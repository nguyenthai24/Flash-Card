import {
  ConflictException,
  ForbiddenException,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { Request } from 'express';
import { mongo } from 'mongoose';

import { OAUTH_REPOSITORY } from '@/common/constants/repository.constant';
import { UserRole } from '@/common/shares/enums';
import { AuthService } from '../auth/auth.service';
import { AuthUserRecord } from '../auth/interfaces/auth-repository.interface';
import { OauthService } from './oauth.service';
import { OAuthProfile } from './types/oauth.type';

describe('OauthService', () => {
  let service: OauthService;
  const request = {} as Request;
  const profile: OAuthProfile = {
    provider: 'google',
    id: 'provider-id',
    email: ' Learner@Example.com ',
    emailVerified: true,
    name: 'Learner',
  };
  const user: AuthUserRecord = {
    id: 'user-id',
    email: 'learner@example.com',
    role: UserRole.USER,
    email_verified_at: new Date(),
    failed_login_attempts: 0,
    must_reset_password: false,
  };
  const link = {
    id: 'link-id',
    userId: user.id,
    provider: profile.provider,
    providerUserId: profile.id,
  };
  const repository = {
    findByProviderAccount: jest.fn(),
    create: jest.fn(),
  };
  const auth = {
    findUserForOAuthById: jest.fn(),
    findUserForOAuthByEmail: jest.fn(),
    createUserForOAuth: jest.fn(),
    assertCanLogin: jest.fn((record: AuthUserRecord) =>
      AuthService.prototype.assertCanLogin(record),
    ),
    startSession: jest.fn(),
  };
  const duplicate = () =>
    new mongo.MongoServerError({ message: 'duplicate key', code: 11000 });

  beforeEach(async () => {
    jest.clearAllMocks();
    repository.findByProviderAccount.mockReset().mockResolvedValue(null);
    repository.create.mockReset().mockResolvedValue(link);
    auth.findUserForOAuthById.mockReset().mockResolvedValue(user);
    auth.findUserForOAuthByEmail.mockReset().mockResolvedValue(user);
    auth.createUserForOAuth.mockReset().mockResolvedValue(user);
    auth.startSession.mockReset().mockResolvedValue({ tokens: 'session' });

    const module = await Test.createTestingModule({
      providers: [
        OauthService,
        { provide: OAUTH_REPOSITORY, useValue: repository },
        { provide: AuthService, useValue: auth },
      ],
    }).compile();
    service = module.get(OauthService);
  });

  it('rejects an unverified provider profile', async () => {
    await expect(
      service.loginWithOAuth({ ...profile, emailVerified: false }, request),
    ).rejects.toBeInstanceOf(UnauthorizedException);
    expect(repository.findByProviderAccount).not.toHaveBeenCalled();
  });

  it('starts a session for an existing link after checking the user', async () => {
    repository.findByProviderAccount.mockResolvedValue(link);
    await expect(service.loginWithOAuth(profile, request)).resolves.toEqual({
      tokens: 'session',
    });
    expect(auth.findUserForOAuthById).toHaveBeenCalledWith(user.id);
    expect(auth.assertCanLogin).toHaveBeenCalledWith(user);
    expect(auth.startSession).toHaveBeenCalledWith(user.id, request, true);
    expect(repository.create).not.toHaveBeenCalled();
  });

  it('rejects a link whose user no longer exists', async () => {
    repository.findByProviderAccount.mockResolvedValue(link);
    auth.findUserForOAuthById.mockResolvedValue(null);
    await expect(
      service.loginWithOAuth(profile, request),
    ).rejects.toBeInstanceOf(NotFoundException);
    expect(auth.startSession).not.toHaveBeenCalled();
  });

  it('does not start a session for a locked linked user', async () => {
    repository.findByProviderAccount.mockResolvedValue(link);
    auth.findUserForOAuthById.mockResolvedValue({
      ...user,
      must_reset_password: true,
    });
    await expect(
      service.loginWithOAuth(profile, request),
    ).rejects.toBeInstanceOf(ForbiddenException);
    expect(auth.startSession).not.toHaveBeenCalled();
  });

  it('links an existing verified user by normalized email', async () => {
    await service.loginWithOAuth(profile, request);
    expect(auth.findUserForOAuthByEmail).toHaveBeenCalledWith(user.email);
    expect(repository.create).toHaveBeenCalledWith({
      userId: user.id,
      provider: profile.provider,
      providerUserId: profile.id,
    });
  });

  it.each([
    ['unverified', { ...user, email_verified_at: null }],
    ['locked', { ...user, must_reset_password: true }],
  ])(
    'does not link or start a session for an %s user',
    async (_label, record) => {
      auth.findUserForOAuthByEmail.mockResolvedValue(record);
      await expect(
        service.loginWithOAuth(profile, request),
      ).rejects.toBeInstanceOf(ForbiddenException);
      expect(repository.create).not.toHaveBeenCalled();
      expect(auth.startSession).not.toHaveBeenCalled();
    },
  );

  it('creates a new user and links the provider', async () => {
    auth.findUserForOAuthByEmail.mockResolvedValue(null);
    await service.loginWithOAuth(profile, request);
    expect(auth.createUserForOAuth).toHaveBeenCalledWith({
      email: user.email,
      first_name: 'Learner',
      avatar: undefined,
    });
    expect(repository.create).toHaveBeenCalled();
  });

  it('checks a user created by a concurrent request before linking', async () => {
    auth.findUserForOAuthByEmail
      .mockResolvedValueOnce(null)
      .mockResolvedValueOnce({ ...user, email_verified_at: null });
    auth.createUserForOAuth.mockRejectedValue(duplicate());
    await expect(
      service.loginWithOAuth(profile, request),
    ).rejects.toBeInstanceOf(ForbiddenException);
    expect(repository.create).not.toHaveBeenCalled();
  });

  it('links a verified user created by a concurrent request', async () => {
    auth.findUserForOAuthByEmail
      .mockResolvedValueOnce(null)
      .mockResolvedValueOnce(user);
    auth.createUserForOAuth.mockRejectedValue(duplicate());
    await service.loginWithOAuth(profile, request);
    expect(repository.create).toHaveBeenCalledWith({
      userId: user.id,
      provider: profile.provider,
      providerUserId: profile.id,
    });
  });

  it('accepts a duplicate link only when it belongs to the same user', async () => {
    repository.findByProviderAccount
      .mockResolvedValueOnce(null)
      .mockResolvedValueOnce(link);
    repository.create.mockRejectedValue(duplicate());
    await service.loginWithOAuth(profile, request);
    expect(auth.startSession).toHaveBeenCalledWith(user.id, request, true);
  });

  it('rejects a duplicate link belonging to another user', async () => {
    repository.findByProviderAccount
      .mockResolvedValueOnce(null)
      .mockResolvedValueOnce({ ...link, userId: 'other-user' });
    repository.create.mockRejectedValue(duplicate());
    await expect(
      service.loginWithOAuth(profile, request),
    ).rejects.toBeInstanceOf(ConflictException);
    expect(auth.startSession).not.toHaveBeenCalled();
  });

  it('propagates database failures', async () => {
    const error = new Error('database unavailable');
    repository.create.mockRejectedValue(error);
    await expect(service.loginWithOAuth(profile, request)).rejects.toBe(error);
  });
});
