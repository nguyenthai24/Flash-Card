import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpException,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Post,
  Query,
  Req,
  Res,
  UseGuards,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import type { Request, Response } from 'express';

import { CurrentUser } from '@/common/decorators/current-user.decorator';

import {
  LoginDto,
  ResendVerificationDto,
  VerifyEmailDto,
} from './dto/request/login.dto';
import { RegisterDto } from './dto/request/register.dto';
import { AuthService } from './auth.service';
import {
  // accessCookie,
  baseCookie,
  // refreshCookie,
} from './constants/auth.constans';
import { Public } from '@/common/decorators/public.decorator';
import { JwtRefreshGuard } from '@/common/guards/jw-refresh.guard';
import { SessionService } from './services/session.service';

const ACCESS_COOKIE = 'access_token';
const REFRESH_COOKIE = 'refresh_token';
const OAUTH_STATE_COOKIE_PREFIX = 'oauth_state';
type OAuthProvider = 'google' | 'facebook' | 'github';

@ApiTags('Auth')
@Controller()
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly config: ConfigService,
    private readonly sessions: SessionService,
  ) {}

  @Public()
  @Post('auth/register')
  @Throttle({ default: { limit: 5, ttl: 60_000 } })
  @ApiOperation({ summary: 'Đăng ký và gửi mã OTP xác minh email' })
  async register(@Body() dto: RegisterDto) {
    return this.authService.register(dto);
  }

  @Public()
  @Post('auth/verify-email')
  @Throttle({ default: { limit: 5, ttl: 60_000 } })
  @ApiOperation({ summary: 'Xác minh email bằng mã OTP' })
  async verifyEmail(@Body() dto: VerifyEmailDto) {
    return this.authService.verifyOtp(dto.email, dto.code);
  }

  @Public()
  @Post('auth/resend-verification')
  @Throttle({ default: { limit: 1, ttl: 60_000 } })
  @ApiOperation({ summary: 'Gửi lại mã OTP xác minh email' })
  async resendVerification(@Body() dto: ResendVerificationDto) {
    return this.authService.resendOtp(dto.email);
  }

  @Public()
  @Post('auth/login')
  @Throttle({ default: { limit: 5, ttl: 60_000 } })
  @ApiOperation({ summary: 'Đăng nhập và thiết lập cookie phiên httpOnly' })
  async login(
    @Body() dto: LoginDto,
    @Req() request: Request,
    @Res({ passthrough: true }) response: Response,
  ) {
    const result = await this.authService.login(dto);
    // const result = await this.authService.login(
    //   dto.email,
    //   dto.password,
    //   dto.rememberMe ?? false,
    //   {
    //     ipAddress: request.ip,
    //     userAgent:
    //       typeof request.headers['user-agent'] === 'string'
    //         ? request.headers['user-agent']
    //         : undefined,
    //   },
    // );

    // this.setSessionCookies(response, {
    //   accessToken: result.data.accessToken,
    //   refreshToken: result.data.refreshToken,
    // });

    return { data: null, message: 'Đăng nhập thành công.' };
  }

  // @Public()
  // @UseGuards(JwtRefreshGuard)
  // @Post('auth/refresh')
  // @ApiOperation({ summary: 'Làm mới cookie token truy cập' })
  // async refresh(
  //   @Req() request: Request,
  //   @Res({ passthrough: true }) response: Response,
  //   @CurrentUser() u,
  // ) {
  //   try {
  //     this.setSessionCookies(
  //       response,
  //       await this.authService.refresh(u, u.refreshToken),
  //     );
  //     return { data: null, message: 'Phiên đăng nhập đã được làm mới.' };
  //   } catch (e) {
  //     this.clearCookies(response);
  //     throw e;
  //   }
  // }
  // @Public()
  // @UseGuards(JwtRefreshGuard)
  // @Post('auth/logout')
  // @ApiOperation({ summary: 'Đăng xuất và xóa cookie phiên' })
  // async logout(
  //   @CurrentUser() user: { sub: string; sid: string },
  //   @Req() request: Request,
  //   @Res({ passthrough: true }) response: Response,
  // ) {
  //   this.assertTrustedOrigin(request);
  //   const result = await this.authService.logout(user.sub, user.sid);
  //   response.clearCookie(
  //     ACCESS_COOKIE,
  //     this.authService.accessTokenCookieOptions(),
  //   );
  //   response.clearCookie(
  //     REFRESH_COOKIE,
  //     this.authService.refreshTokenCookieOptions(),
  //   );
  //   return result;
  // }

  // @Get('auth/me')
  // @ApiOperation({ summary: 'Lấy thông tin người dùng đã xác thực' })
  // me(@CurrentUser() user: { sub: string }) {
  //   return this.authService.getProfile(user.sub);
  // }

  // @Public()
  // @Post('auth/verify-email')
  // @Throttle({ default: { limit: 5, ttl: 60_000 } })
  // @ApiOperation({ summary: 'Xác minh email bằng mã OTP' })
  // verifyEmail(@Body() dto: VerifyEmailDto) {
  //   return this.authService.verifyEmail(dto.email, dto.code);
  // }

  // @Public()
  // @Post('auth/resend-verification')
  // @Throttle({ default: { limit: 3, ttl: 60_000 } })
  // @ApiOperation({ summary: 'Gửi lại mã OTP xác minh email' })
  // resendVerification(@Body() dto: ResendVerificationDto) {
  //   return this.authService.resendVerification(dto.email);
  // }

  // @Public()
  // @Post('auth/forgot-password')
  // @Throttle({ default: { limit: 3, ttl: 60_000 } })
  // @ApiOperation({ summary: 'Yêu cầu đặt lại mật khẩu' })
  // forgotPassword(@Body() dto: ResendVerificationDto) {
  //   return this.authService.requestPasswordReset(dto.email);
  // }

  // @Public()
  // @Post('auth/reset-password')
  // @ApiOperation({ summary: 'Đặt lại mật khẩu bằng mã OTP' })
  // resetPassword(@Body() dto: ResetPasswordDto) {
  //   return this.authService.resetPassword(
  //     dto.token,
  //     dto.password,
  //     dto.re_password,
  //   );
  // }

  // @Public()
  // @Get('auth/oauth/providers')
  // @ApiOperation({ summary: 'Liệt kê các nhà cung cấp OAuth đã cấu hình' })
  // oauthProviders() {
  //   return { data: this.authService.getConfiguredOAuthProviders() };
  // }

  // @Public()
  // @Get('oauth/:provider')
  // @ApiOperation({ summary: 'Bắt đầu quá trình OAuth với nhà cung cấp' })
  // startOAuth(@Req() request: Request, @Res() response: Response): void {
  //   const rawProvider = request.params.provider;
  //   const provider = this.parseProvider(
  //     Array.isArray(rawProvider) ? (rawProvider[0] ?? '') : rawProvider,
  //   );
  //   const state = this.authService.createOAuthState();
  //   response.cookie(`${OAUTH_STATE_COOKIE_PREFIX}_${provider}`, state, {
  //     ...this.authService.accessTokenCookieOptions(),
  //     path: `/api/oauth/${provider}`,
  //     maxAge: 10 * 60 * 1000,
  //   });
  //   response.redirect(
  //     this.authService.getOAuthAuthorizationUrl(provider, state),
  //   );
  // }

  // @Public()
  // @Get('oauth/:provider/callback')
  // async completeOAuth(
  //   @Req() request: Request,
  //   @Res() response: Response,
  //   @Query('code') code?: string,
  //   @Query('state') state?: string,
  //   @Query('error') providerError?: string,
  // ): Promise<void> {
  //   const rawProvider = request.params.provider;
  //   const provider = this.parseProvider(
  //     Array.isArray(rawProvider) ? (rawProvider[0] ?? '') : rawProvider,
  //   );
  //   const stateCookieName = `${OAUTH_STATE_COOKIE_PREFIX}_${provider}`;
  //   const stateCookie = this.readCookie(request, stateCookieName);
  //   response.clearCookie(stateCookieName, {
  //     ...this.authService.accessTokenCookieOptions(),
  //     path: `/api/oauth/${provider}`,
  //   });

  //   if (
  //     !state ||
  //     !stateCookie ||
  //     state !== stateCookie ||
  //     providerError ||
  //     !code
  //   ) {
  //     response.redirect(this.oauthResultUrl('error'));
  //     return;
  //   }

  //   try {
  //     const result = await this.authService.loginWithOAuth(provider, code);
  //     this.setSessionCookies(response, {
  //       accessToken: result.accessToken,
  //       refreshToken: result.refreshToken,
  //     });
  //     response.redirect(this.oauthResultUrl('success'));
  //   } catch (error) {
  //     if (error instanceof HttpException) {
  //       response.redirect(this.oauthResultUrl('error'));
  //       return;
  //     }
  //     throw error;
  //   }
  // }

  // private setSessionCookies(
  //   res: Response,
  //   t: { accessToken: string; refreshToken: string },
  // ) {
  //   res.cookie('access_token', t.accessToken, accessCookie);
  //   res.cookie('refresh_token', t.refreshToken, refreshCookie);
  //   res.cookie('logged_in', '1', {
  //     secure: refreshCookie.secure,
  //     sameSite: 'lax',
  //     path: '/',
  //     maxAge: refreshCookie.maxAge,
  //   }); // chỉ cho middleware Next.js
  // }

  // private clearCookies(res: Response) {
  //   res.clearCookie('access_token', { ...baseCookie, path: '/' });
  //   res.clearCookie('refresh_token', { ...baseCookie, path: '/auth' });
  //   res.clearCookie('logged_in', { path: '/' });
  // }

  // // @Get('sessions')
  // // list(@CurrentUser() u) {
  // //   return this.sessions.list(u.userId, u.sid);
  // // }

  // @Delete('sessions/:sid')
  // @HttpCode(204)
  // revokeOne(
  //   @CurrentUser() u: { sub: string },
  //   @Param('sid', ParseUUIDPipe) sid: string,
  // ) {
  //   return this.sessions.revoke(u.sub, sid);
  // }

  // @Delete('sessions')
  // @HttpCode(204)
  // revokeOthers(@CurrentUser() u: { sub: string; sid: string }) {
  //   return this.sessions.revokeAll(u.sub, u.sid);
  // }

  // private readCookie(request: Request, name: string): string | undefined {
  //   const cookieHeader = request.headers.cookie;
  //   if (!cookieHeader) return undefined;
  //   const value = cookieHeader
  //     .split(';')
  //     .map((item) => item.trim())
  //     .find((item) => item.startsWith(`${name}=`))
  //     ?.slice(name.length + 1);
  //   return value ? decodeURIComponent(value) : undefined;
  // }

  // private parseProvider(value: string): OAuthProvider {
  //   if (value === 'google' || value === 'facebook' || value === 'github') {
  //     return value;
  //   }
  //   throw new HttpException(
  //     {
  //       code: 'UNSUPPORTED_OAUTH_PROVIDER',
  //       message: 'Nhà cung cấp OAuth không hỗ trợ.',
  //     },
  //     HttpStatus.BAD_REQUEST,
  //   );
  // }

  // private oauthResultUrl(status: 'success' | 'error'): string {
  //   const url = new URL('/auth/callback', this.authService.getFrontendUrl());
  //   url.searchParams.set('status', status);
  //   return url.toString();
  // }

  // private assertTrustedOrigin(request: Request): void {
  //   const origin = request.headers.origin;
  //   const trustedOrigin = new URL(
  //     this.config.get<string>('app.frontendUrl') ?? 'http://localhost:3010',
  //   ).origin;
  //   if (origin && origin !== trustedOrigin) {
  //     throw new HttpException(
  //       { code: 'UNTRUSTED_ORIGIN', message: 'Nguồn yêu cầu không được phép.' },
  //       HttpStatus.FORBIDDEN,
  //     );
  //   }
  // }
}
