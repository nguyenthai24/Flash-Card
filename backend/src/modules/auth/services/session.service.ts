import { REDIS_CLIENT } from '@/infrastructure/redis/redis.constants';
import { RedisService } from '@/infrastructure/redis/redis.service';
import { Inject, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import Redis from 'ioredis/built/Redis';
import { Model, Types } from 'mongoose';
import { REFRESH_TTL_SEC } from '../constants/auth.constans';
import {
  DeviceSession,
  DeviceSessionDocument,
} from '@/schemas/device-session.schema';

export interface DeviceInfo {
  deviceName?: string;
  browser?: string;
  os?: string;
  ipAddress?: string;
  userAgent?: string;
  rememberMe?: boolean;
}

const ROTATE_LUA = `
local cur = redis.call('HGET', KEYS[1], 'tokenHash')
if not cur then return 0 end
if cur ~= ARGV[1] then 
    redis.call('DEL', KEYS[1])
    redis.call('ZREM', KEYS[2], ARGV[3])
    return -1
end
redis.call('HSET', KEYS[1], 'tokenHash', ARGV[2], 'lastUsedAt', ARGV[4])
return 1`;

export type RotateResult = 'ok' | 'missing' | 'reuse';

@Injectable()
export class SessionService {
  constructor(
    @Inject(REDIS_CLIENT) private redis: Redis,
    @InjectModel(DeviceSession.name)
    private readonly deviceSessionModel: Model<DeviceSessionDocument>,
  ) {}

  private key = (uid: string, sid: string) => `session:${uid}:${sid}`;
  private idx = (uid: string) => `session:${uid}`;

  async create(
    uid: string,
    sid: string,
    tokenHash: string,
    deviceInfo: DeviceInfo = {},
  ) {
    const now = Date.now();

    await this.redis
      .multi()
      .hset(this.key(uid, sid), { tokenHash, createdAt: now, lastUsedAt: now })
      .expire(this.key(uid, sid), REFRESH_TTL_SEC)
      .zadd(this.idx(uid), now + REFRESH_TTL_SEC * 1000, sid)
      .expire(this.idx(uid), REFRESH_TTL_SEC)
      .exec();

    await this.deviceSessionModel.create({
      userId: new Types.ObjectId(uid),
      sessionId: sid,
      tokenHash,
      ...deviceInfo,
      lastUsedAt: new Date(now),
      expiresAt: new Date(now + REFRESH_TTL_SEC * 1000),
    });
  }

  // So sánh và ghi đè trong 1 bước atomic. Lệch hash => xoá phiên ngay trong script.
  async rotate(
    uid: string,
    sid: string,
    oldHash: string,
    newHash: string,
  ): Promise<RotateResult> {
    const r = (await this.redis.eval(
      ROTATE_LUA,
      2,
      this.key(uid, sid),
      this.idx(uid),
      oldHash,
      newHash,
      sid,
      Date.now(),
    )) as number;
    const result: RotateResult = r === 1 ? 'ok' : r === 0 ? 'missing' : 'reuse';

    if (result === 'ok') {
      await this.deviceSessionModel.updateOne(
        { userId: new Types.ObjectId(uid), sessionId: sid },
        {
          $set: {
            tokenHash: newHash,
            lastUsedAt: new Date(),
            expiresAt: new Date(Date.now() + REFRESH_TTL_SEC * 1000),
            revokedAt: null,
          },
        },
      );
    }

    return result;
  }

  exists(uid: string, sid: string) {
    return this.redis.exists(this.key(uid, sid));
  }

  async revoke(uid: string, sid: string) {
    await this.redis
      .multi()
      .del(this.key(uid, sid))
      .zrem(this.idx(uid), sid)
      .exec();

    await this.deviceSessionModel.updateOne(
      { userId: new Types.ObjectId(uid), sessionId: sid },
      { $set: { revokedAt: new Date() } },
    );
  }

  async revokeAll(uid: string, exceptSid?: string) {
    const sids = await this.redis.zrange(this.idx(uid), '0', '-1');
    await Promise.all(
      sids.filter((s) => s !== exceptSid).map((s) => this.revoke(uid, s)),
    );

    await this.deviceSessionModel.updateMany(
      {
        userId: new Types.ObjectId(uid),
        ...(exceptSid ? { sessionId: { $ne: exceptSid } } : {}),
        revokedAt: null,
      },
      { $set: { revokedAt: new Date() } },
    );
  }
}
