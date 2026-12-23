import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { Test } from '@nestjs/testing';
import * as argon2 from 'argon2';

import { AUTH_REPOSITORY } from '@/common/constants/repository.constant';
import { RedisService } from '@/infrastructure/redis/redis.service';
import { MailService } from '../mail/mail.service';
import { AuthService } from './auth.service';
import { SessionService } from './services/session.service';
import { TokenService } from './services/token.service';

describe('AuthService OAuth user creation', () => {
  it('creates verified users with hashed placeholder passwords', async () => {
    const repository = {
      create: jest.fn().mockImplementation((data) => Promise.resolve(data)),
    };
    const module = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: AUTH_REPOSITORY, useValue: repository },
        {
          provide: ConfigService,
          useValue: {
            get: () => undefined,
            getOrThrow: () => 'http://localhost',
          },
        },
        { provide: JwtService, useValue: {} },
        { provide: RedisService, useValue: {} },
        { provide: TokenService, useValue: {} },
        { provide: SessionService, useValue: {} },
        { provide: MailService, useValue: {} },
      ],
    }).compile();
    const service = module.get(AuthService);

    await service.createUserForOAuth({ email: 'one@example.com' });
    await service.createUserForOAuth({ email: 'two@example.com' });

    const first = repository.create.mock.calls[0][0];
    const second = repository.create.mock.calls[1][0];
    expect(first.email_verified_at).toBeInstanceOf(Date);
    expect(first.password).toMatch(/^\$argon2/);
    expect(second.password).not.toBe(first.password);
    expect(await argon2.verify(first.password, '')).toBe(false);
  });
});
