import { BadRequestException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { Test } from '@nestjs/testing';

import { AUTH_REPOSITORY } from '@/common/constants/repository.constant';
import { REDIS_KEY } from '@/infrastructure/redis/redis.constants';
import { RedisService } from '@/infrastructure/redis/redis.service';
import { sha256 } from '@/utils';
import { MailService } from '../mail/mail.service';
import { AuthService } from './auth.service';
import { SessionService } from './services/session.service';
import { TokenService } from './services/token.service';

describe('AuthService.verifyOtp', () => {
  const email = 'learner@example.com';
  const otp = '123456';
  const redis = {
    get: jest.fn(),
    incrementAndCheckLimit: jest.fn(),
    delete: jest.fn(),
  };
  const repository = { markEmailVerified: jest.fn() };
  let service: AuthService;

  beforeEach(async () => {
    jest.resetAllMocks();
    redis.get.mockResolvedValue(sha256(otp));
    redis.incrementAndCheckLimit.mockResolvedValue(true);
    redis.delete.mockResolvedValue(undefined);
    repository.markEmailVerified.mockResolvedValue(true);

    const module = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: AUTH_REPOSITORY, useValue: repository },
        {
          provide: ConfigService,
          useValue: new ConfigService({ CLIENT_URL: 'http://localhost' }),
        },
        { provide: JwtService, useValue: {} },
        { provide: RedisService, useValue: redis },
        { provide: TokenService, useValue: {} },
        { provide: SessionService, useValue: {} },
        { provide: MailService, useValue: {} },
      ],
    }).compile();
    service = module.get(AuthService);
  });

  it('marks the email verified before deleting the OTP', async () => {
    await service.verifyOtp(email, otp);
    expect(repository.markEmailVerified).toHaveBeenCalledWith(email);
    expect(redis.delete).toHaveBeenCalledWith(REDIS_KEY.VERIFICATION(email));
    expect(redis.delete).toHaveBeenCalledWith(
      `${REDIS_KEY.VERIFICATION(email)}:attempts`,
    );
    expect(
      repository.markEmailVerified.mock.invocationCallOrder[0],
    ).toBeLessThan(redis.delete.mock.invocationCallOrder[0]);
  });

  it('does not report success when the email was not updated', async () => {
    repository.markEmailVerified.mockResolvedValue(false);
    await expect(service.verifyOtp(email, otp)).rejects.toBeInstanceOf(
      BadRequestException,
    );
    expect(redis.delete).not.toHaveBeenCalled();
  });

  it('keeps the OTP if updating the user fails', async () => {
    repository.markEmailVerified.mockRejectedValue(new Error('database error'));
    await expect(service.verifyOtp(email, otp)).rejects.toThrow(
      'database error',
    );
    expect(redis.delete).not.toHaveBeenCalled();
  });
});
