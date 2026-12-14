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
      rememberMe: rememberMe,
      expiresAt: expiresAt,
      lastUsedAt: new Date(),
    });
  }
}
