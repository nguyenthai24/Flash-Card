import { NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Test } from '@nestjs/testing';
import type { Request, Response } from 'express';
import {
  request as expressRequest,
  response as expressResponse,
} from 'express';
import { createHash } from 'crypto';

import { RedisService } from '@/infrastructure/redis/redis.service';
import { OauthController } from './oauth.controller';
import { OauthService } from './oauth.service';
import { GoogleProvider } from './services/google.service';

describe('OauthController', () => {
  let controller: OauthController;
  const google = {
    name: 'google',
    authorizeUrl: jest
      .fn()
      .mockReturnValue('https://accounts.google.com/authorize'),
    fetchProfile: jest.fn(),
  };
  const oauth = { loginWithOAuth: jest.fn() };
  const redis = { set: jest.fn(), getDel: jest.fn() };
  const config = {
    get: jest.fn((key: string) =>
      key === 'CLIENT_URL' ? 'http://localhost:3010' : undefined,
    ),
    getOrThrow: jest.fn((key: string) => {
      if (key === 'app.apiUrl') return 'http://localhost:3000/api';
      if (key === 'app.frontendUrl') return 'http://fallback.local:3010';
      throw new Error(`Unknown config: ${key}`);
    }),
  };
  const res = {
    cookie: jest.fn(),
    clearCookie: jest.fn(),
    redirect: jest.fn(),
  };
  const response: Response = Object.assign(Object.create(expressResponse), res);
  const state = 'a'.repeat(43);
  const request: Request = Object.assign(Object.create(expressRequest), {
    cookies: { oauth_state: state },
  });
  const saved = {
    provider: 'google',
    verifier: 'verifier',
    next: '/dashboard',
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    redis.getDel.mockReset().mockResolvedValue(saved);
    google.fetchProfile.mockReset().mockResolvedValue({
      provider: 'google',
      id: 'provider-id',
      email: 'user@example.com',
      emailVerified: true,
    });
    oauth.loginWithOAuth.mockReset().mockResolvedValue({
      tokens: { accessToken: 'access', refreshToken: 'refresh' },
      rememberMe: true,
      expiresAt: new Date(Date.now() + 60_000),
    });

    const module = await Test.createTestingModule({
      controllers: [OauthController],
      providers: [
        { provide: GoogleProvider, useValue: google },
        { provide: OauthService, useValue: oauth },
        { provide: RedisService, useValue: redis },
        { provide: ConfigService, useValue: config },
      ],
    }).compile();
    controller = module.get(OauthController);
  });

  it('stores a one-time state and redirects to the provider', async () => {
    await controller.start('google', '/dashboard', response);

    const [key, value, ttl] = redis.set.mock.calls[0];
    expect(key).toMatch(/^oauth:[A-Za-z0-9_-]{43}$/);
    expect(value).toEqual({
      provider: 'google',
      verifier: expect.stringMatching(/^[A-Za-z0-9_-]{43}$/),
      next: '/dashboard',
    });
    expect(ttl).toBe(600);
    expect(res.cookie).toHaveBeenCalledWith(
      'oauth_state',
      key.slice(6),
      expect.objectContaining({
        httpOnly: true,
        path: '/api/oauth',
        maxAge: 600_000,
      }),
    );
    expect(google.authorizeUrl).toHaveBeenCalledWith({
      state: key.slice(6),
      challenge: createHash('sha256')
        .update(value.verifier)
        .digest('base64url'),
      redirectUri: 'http://localhost:3000/api/oauth/google/callback',
    });
    expect(res.redirect).toHaveBeenCalledWith(
      'https://accounts.google.com/authorize',
    );
  });

  it.each(['//evil.test', '/\\evil.test', '/foo\n//evil.test'])(
    'does not preserve unsafe redirect %s',
    async (next) => {
      await controller.start('google', next, response);
      expect(redis.set.mock.calls[0][1].next).toBe('/');
    },
  );

  it('rejects unknown providers', async () => {
    await expect(
      controller.start('unknown', '/', response),
    ).rejects.toBeInstanceOf(NotFoundException);
    expect(redis.set).not.toHaveBeenCalled();
  });

  it('consumes state, creates auth cookies and redirects after a callback', async () => {
    await controller.callback(
      'google',
      { code: 'code', state },
      request,
      response,
    );

    expect(redis.getDel).toHaveBeenCalledWith(`oauth:${state}`);
    expect(google.fetchProfile).toHaveBeenCalledWith({
      code: 'code',
      verifier: saved.verifier,
      redirectUri: 'http://localhost:3000/api/oauth/google/callback',
    });
    expect(oauth.loginWithOAuth).toHaveBeenCalledWith(
      expect.objectContaining({ provider: 'google' }),
      request,
    );
    expect(res.clearCookie).toHaveBeenCalledWith(
      'oauth_state',
      expect.objectContaining({ path: '/api/oauth' }),
    );
    expect(res.cookie).toHaveBeenCalledWith(
      'access_token',
      'access',
      expect.any(Object),
    );
    expect(res.redirect).toHaveBeenCalledWith(
      'http://localhost:3010/dashboard',
    );
  });

  it('rejects state that does not match the cookie', async () => {
    await controller.callback(
      'google',
      { code: 'code', state },
      Object.assign(Object.create(expressRequest), {
        cookies: { oauth_state: 'other' },
      }),
      response,
    );
    expect(redis.getDel).not.toHaveBeenCalled();
    expect(res.redirect).toHaveBeenCalledWith(
      'http://localhost:3010/login?error=oauth_state',
    );
  });

  it('rejects malformed callback parameters', async () => {
    await controller.callback(
      'google',
      { code: 'code', state: 'bad' },
      request,
      response,
    );
    expect(redis.getDel).not.toHaveBeenCalled();
    expect(res.redirect).toHaveBeenCalledWith(
      'http://localhost:3010/login?error=oauth_denied',
    );
  });

  it('rejects consumed state and provider mismatches', async () => {
    redis.getDel
      .mockResolvedValueOnce(null)
      .mockResolvedValueOnce({ ...saved, provider: 'other' });
    await controller.callback(
      'google',
      { code: 'code', state },
      request,
      response,
    );
    await controller.callback(
      'google',
      { code: 'code', state },
      request,
      response,
    );
    expect(res.redirect).toHaveBeenNthCalledWith(
      1,
      'http://localhost:3010/login?error=oauth_expired',
    );
    expect(res.redirect).toHaveBeenNthCalledWith(
      2,
      'http://localhost:3010/login?error=oauth_state',
    );
    expect(google.fetchProfile).not.toHaveBeenCalled();
  });

  it('redirects safely on provider or login failure', async () => {
    google.fetchProfile.mockRejectedValue(new Error('provider failure'));
    await controller.callback(
      'google',
      { code: 'code', state },
      request,
      response,
    );
    expect(res.redirect).toHaveBeenCalledWith(
      'http://localhost:3010/login?error=oauth_failed',
    );
    expect(oauth.loginWithOAuth).not.toHaveBeenCalled();
  });

  it('rejects a profile from a different provider', async () => {
    google.fetchProfile.mockResolvedValue({ provider: 'other' });
    await controller.callback(
      'google',
      { code: 'code', state },
      request,
      response,
    );
    expect(oauth.loginWithOAuth).not.toHaveBeenCalled();
    expect(res.redirect).toHaveBeenCalledWith(
      'http://localhost:3010/login?error=oauth_failed',
    );
  });

  it('does not redirect to an unsafe saved next value', async () => {
    redis.getDel.mockResolvedValue({ ...saved, next: '//evil.test' });
    await controller.callback(
      'google',
      { code: 'code', state },
      request,
      response,
    );
    expect(res.redirect).toHaveBeenCalledWith('http://localhost:3010/');
  });

  it('surfaces Redis failures instead of starting login', async () => {
    const error = new Error('Redis unavailable');
    redis.getDel.mockRejectedValue(error);
    await expect(
      controller.callback('google', { code: 'code', state }, request, response),
    ).rejects.toBe(error);
    expect(oauth.loginWithOAuth).not.toHaveBeenCalled();
  });
});
