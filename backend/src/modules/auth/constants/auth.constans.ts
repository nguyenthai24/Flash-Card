// auth/auth.constants.ts
import { createHash } from 'crypto';

export const ACCESS_TTL_SEC = 30 * 60; // 30 minutes
export const REFRESH_TTL_SEC = 7 * 24 * 60 * 60; // 7 days

const isProd = process.env.NODE_ENV === 'production';

export const baseCookie = {
  httpOnly: true,
  secure: isProd,
  sameSite: 'lax' as const,
};

export const accessCookie = {
  ...baseCookie,
  path: '/',
  maxAge: ACCESS_TTL_SEC * 1000,
};

export const refreshCookie = {
  ...baseCookie,
  path: '/auth',
  maxAge: REFRESH_TTL_SEC * 1000,
};

export type JwtPayload = { sub: string; sid: string };
export const sha256 = (s: string) =>
  createHash('sha256').update(s).digest('hex');
