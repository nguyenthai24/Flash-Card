import {
  Inject,
  Injectable,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';

import Redis from 'ioredis';
import { REDIS_CLIENT } from './redis.constants';
// import { REFRESH_TTL_SEC } from '@/modules/auth/constants/auth.constans';

@Injectable()
export class RedisService implements OnModuleInit, OnModuleDestroy {
  constructor(
    @Inject(REDIS_CLIENT)
    private readonly redis: Redis,
  ) {}

  async onModuleInit(): Promise<void> {
    await this.redis.ping();
  }

  async onModuleDestroy(): Promise<void> {
    await this.redis.quit();
  }

  async ping(): Promise<string> {
    return this.redis.ping();
  }

  async get<T>(key: string): Promise<T | null> {
    const value = await this.redis.get(key);

    if (value === null) {
      return null;
    }

    return JSON.parse(value) as T;
  }

  async set<T>(key: string, value: T, ttl?: number): Promise<void> {
    const serializedValue = JSON.stringify(value);

    if (ttl !== undefined) {
      await this.redis.set(key, serializedValue, 'EX', ttl);

      return;
    }

    await this.redis.set(key, serializedValue);
  }

  async setIfNotExists(key: string, value: any, ttl: number): Promise<boolean> {
    const result = await this.redis.set(key, JSON.stringify(value), 'EX', ttl);
    return result === 'OK';
  }

  async delete(key: string): Promise<void> {
    await this.redis.del(key);
  }

  async exists(key: string): Promise<boolean> {
    return (await this.redis.exists(key)) === 1;
  }

  async incrementAndCheckLimit(
    counterKey: string,
    keyToDeleteOnLimit: string,
    limit: number,
    ttlSeconds: number,
  ): Promise<boolean> {
    const result = await this.redis.eval(
      `
        local attempts = redis.call('INCR', KEYS[1])
        if attempts == 1 then
          redis.call('EXPIRE', KEYS[1], ARGV[1])
        end
        if attempts > tonumber(ARGV[2]) then
          redis.call('DEL', KEYS[2])
          return 0
        end
        return 1
      `,
      2,
      counterKey,
      keyToDeleteOnLimit,
      ttlSeconds,
      limit,
    );

    return result === 1;
  }

  async getDel<T>(key: string): Promise<T | null> {
    const value = await this.redis.getdel(key);
    return value === null ? null : (JSON.parse(value) as T);
  }

  /**
   *
   */
  // async createSession(
  //   key: string,
  //   idx: string,
  //   sid: string,
  //   tokenHash: string,
  //   lastUsedAt: number,
  // ) {
  //   return this.redis
  //     .multi()
  //     .hset(key, {
  //       tokenHash: tokenHash,
  //       createdAt: lastUsedAt,
  //       lastUsedAt: lastUsedAt,
  //     })
  //     .expire(key, REFRESH_TTL_SEC)
  //     .zadd(idx, lastUsedAt + REFRESH_TTL_SEC * 1000, sid)
  //     .expire(idx, REFRESH_TTL_SEC);
  // }
}
