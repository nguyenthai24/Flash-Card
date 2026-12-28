import { createHash } from 'crypto';
import { Response } from 'express';

// auth/auth.constants.ts
export const ACCESS_TTL_SEC = 15 * 60; // 15 minutes
export const RESET_TTL_SEC = 15 * 60;
export const REFRESH_TTL_REMEMBER_SEC = 30 * 24 * 60 * 60; // 30 days
export const REFRESH_TTL_SESSION_SEC = 24 * 60 * 60; // 1 day

const isProd = process.env.NODE_ENV === 'production';
export const baseCookie = {
  httpOnly: true,
  secure: isProd,
  sameSite: 'lax' as const,
};

export type JwtPayload = { sub: string; sid: string };
export type RefreshPayload = JwtPayload & { rm: boolean; exp: number };
export type AuthSession = {
  tokens: { accessToken: string; refreshToken: string };
  rememberMe: boolean;
  expiresAt: Date; // hạn tuyệt đối của phiên
};

export const sha256 = (s: string) =>
  createHash('sha256').update(s).digest('hex');

export function setAuthCookies(res: Response, s: AuthSession) {
  console.log('Setting auth cookies for session:', s);
  // Không ghi nhớ: không đặt maxAge => cookie phiên, đóng trình duyệt là mấts
  const age = s.rememberMe
    ? { maxAge: Math.max(s.expiresAt.getTime() - Date.now(), 0) }
    : {};

  // Cookie access sống bằng cookie refresh. JWT bên trong vẫn hết hạn sau 15 phút,
  // nhưng BE nhận được TOKEN_EXPIRED thay vì TOKEN_MISSING (trình duyệt không xoá cookie sớm)
  res.cookie('access_token', s.tokens.accessToken, {
    ...baseCookie,
    path: '/',
    ...age,
  });
  res.cookie('refresh_token', s.tokens.refreshToken, {
    ...baseCookie,
    path: '/api/auth',
    ...age,
  });
  res.cookie('refresh_token213', 567, {
    ...baseCookie,
    path: '/',
    ...age,
  });
  res.cookie('logged_in', '1', {
    secure: isProd,
    sameSite: 'lax',
    path: '/',
    ...age,
  });
}

export function clearAuthCookies(res: Response) {
  res.clearCookie('access_token', { ...baseCookie, path: '/' });
  res.clearCookie('refresh_token', { ...baseCookie, path: '/api/auth' });
  res.clearCookie('logged_in', { path: '/' });
}
