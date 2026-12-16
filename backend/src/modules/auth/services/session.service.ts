import { REDIS_CLIENT } from '@/infrastructure/redis/redis.constants';
import { RedisService } from '@/infrastructure/redis/redis.service';
import { Inject, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import Redis from 'ioredis/built/Redis';
import { Model, Types } from 'mongoose';
import { UAParser } from 'ua-parser-js';

import {
  DeviceSession,
  DeviceSessionDocument,
  RevokeReason,
} from '@/schemas/device-session.schema';
import { Request } from 'express';

export interface DeviceInfo {
  deviceName?: string;
  browser?: string;
  os?: string;
  ipAddress?: string;
  userAgent?: string;
  rememberMe?: boolean;
}

interface CreateSessionPayload {
  userId: string;
  sessionId: string;
  tokenHash: string;
  rememberMe?: boolean;
  expiresAt?: Date;
  req: Request;
}

// const ROTATE_LUA = `
// local cur = redis.call('HGET', KEYS[1], 'tokenHash')
// if not cur then return 0 end
// if cur ~= ARGV[1] then
//     redis.call('DEL', KEYS[1])
//     redis.call('ZREM', KEYS[2], ARGV[3])
//     return -1
// end
// redis.call('HSET', KEYS[1], 'tokenHash', ARGV[2], 'lastUsedAt', ARGV[4])
// return 1`;

// export type RotateResult = 'ok' | 'missing' | 'reuse';

@Injectable()
export class SessionService {
  constructor(
    // @Inject(REDIS_CLIENT) private redis: Redis,
    @InjectModel(DeviceSession.name)
    private readonly deviceSessionModel: Model<DeviceSessionDocument>,
  ) {}

  async createSession(payload: CreateSessionPayload) {
    const { userId, sessionId, tokenHash, rememberMe, expiresAt, req } =
      payload;

    const rawUa = (req.headers['user-agent'] ?? '').slice(0, 512);
    const ua = new UAParser(rawUa).getResult();

    const browser = (ua.browser.name ?? 'Unknown').slice(0, 50);
    const os = (ua.os.name ?? 'Unknown').slice(0, 50);

    await this.deviceSessionModel.create({
      userId,
      sessionId,
      tokenHash,
      deviceName: `${browser} on ${os}`.slice(0, 100),
      browser,
      os,
      ipAddress: req.ip,
      userAgent: rawUa?.slice(0, 512),
      rememberMe: rememberMe,
      expiresAt: expiresAt,
      lastUsedAt: new Date(),
    });
  }

  async rotate(
    sessionId: string,
    oldHash: string,
    newHash: string,
  ): Promise<'ok' | 'missing' | 'reuse'> {
    const now = new Date();

    // Khớp hash cũ thì đổi sang hash mới, trong một thao tác atomic
    const hit = await this.deviceSessionModel.findOneAndUpdate(
      {
        sessionId,
        tokenHash: oldHash,
        revokedAt: null,
        expiresAt: { $gt: now },
      },
      { $set: { tokenHash: newHash, lastUsedAt: now } },
    );
    if (hit) return 'ok';

    // Không khớp: phiên không còn, hay token cũ bị dùng lại?
    const s = await this.deviceSessionModel
      .findOne({ sessionId })
      .select('revokedAt expiresAt');
    if (!s || s.revokedAt || s.expiresAt <= now) return 'missing';

    // Phiên còn sống mà hash lệch = token cũ bị dùng lại: thu hồi luôn
    await this.deviceSessionModel.updateOne(
      { sessionId, revokedAt: null },
      { $set: { revokedAt: now, revokeReason: 'reuse' } },
    );
    return 'reuse';
  }

  // Dùng trong guard nếu muốn thu hồi có hiệu lực ngay (mỗi request thêm một truy vấn)
  async isActive(userId: string, sessionId: string) {
    return !!(await this.deviceSessionModel.exists({
      userId,
      sessionId,
      revokedAt: null,
      expiresAt: { $gt: new Date() },
    }));
  }

  async list(userId: string, currentSid: string) {
    const rows = await this.deviceSessionModel
      .find({ userId, revokedAt: null, expiresAt: { $gt: new Date() } })
      .sort({ lastUsedAt: -1 })
      .lean();
    return rows.map((r) => ({
      sessionId: r.sessionId,
      deviceName: r.deviceName,
      ipAddress: r.ipAddress,
      createdAt: r.createdAt,
      lastUsedAt: r.lastUsedAt,
      current: r.sessionId === currentSid,
    }));
  }

  async history(userId: string, limit = 20, before?: Date) {
    const now = new Date();
    const rows = await this.deviceSessionModel
      .find({ userId, ...(before ? { createdAt: { $lt: before } } : {}) })
      .sort({ createdAt: -1 })
      .limit(Math.min(limit, 50))
      .lean();
    return rows.map((r) => ({
      sessionId: r.sessionId,
      deviceName: r.deviceName,
      ipAddress: r.ipAddress,
      createdAt: r.createdAt,
      lastUsedAt: r.lastUsedAt,
      status: r.revokedAt
        ? 'revoked'
        : r.expiresAt <= now
          ? 'expired'
          : 'active',
      revokeReason: r.revokeReason,
    }));
  }

  // userId luôn lấy từ token, không bao giờ từ request => không thu hồi được phiên của người khác
  async revoke(userId: string, sessionId: string, reason: RevokeReason) {
    await this.deviceSessionModel.updateOne(
      { userId, sessionId, revokedAt: null },
      { $set: { revokedAt: new Date(), revokeReason: reason } },
    );
  }

  async revokeAll(
    userId: string,
    exceptSid?: string,
    reason: RevokeReason = 'revoked',
  ) {
    await this.deviceSessionModel.updateMany(
      {
        userId,
        revokedAt: null,
        expiresAt: { $gt: new Date() },
        ...(exceptSid ? { sessionId: { $ne: exceptSid } } : {}),
      },
      { $set: { revokedAt: new Date(), revokeReason: reason } },
    );
  }
}
