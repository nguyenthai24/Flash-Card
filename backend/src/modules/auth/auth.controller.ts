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
  ChangePasswordDto,
  EmailDto,
  LoginDto,
  ResendVerificationDto,
  VerifyEmailDto,
} from './dto/request/login.dto';
import { RegisterDto } from './dto/request/register.dto';
import { AuthService } from './auth.service';
import {
  // accessCookie,
  baseCookie,
  clearAuthCookies,
  setAuthCookies,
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
  @HttpCode(200)
  @Post('login')
  @ApiOperation({ summary: 'Đăng nhập' })
  async login(
    @Body() dto: LoginDto,
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ) {
    const { user, session } = await this.authService.login(dto, req);
    setAuthCookies(res, session);
    return { message: 'Đăng nhập thành công.' };
  }

  @Public()
  @UseGuards(JwtRefreshGuard)
  @HttpCode(200)
  @Post('refresh')
  @ApiOperation({ summary: 'Làm mới token' })
  async refresh(
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ) {
    try {
      const session = await this.authService.refresh(
        req['refreshPayload'],
        req.cookies[REFRESH_COOKIE],
      );
      setAuthCookies(res, session);
      return { message: 'OK' };
    } catch (e) {
      clearAuthCookies(res); // refresh hỏng thì xoá cookie để FE về trang đăng nhập
      throw e;
    }
  }

  @Public()
  @UseGuards(JwtRefreshGuard) // dùng refresh cookie vì access có thể đã hết hạn
  @HttpCode(200)
  @Post('logout')
  @ApiOperation({ summary: 'Đăng xuất' })
  async logout(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    await this.authService.logout(req['refreshPayload']);
    clearAuthCookies(res);
    return { message: 'Đã đăng xuất.' };
  }

  @Public()
  @Throttle({ default: { limit: 3, ttl: 60_000 } })
  @Post('forgot-password')
  @HttpCode(200)
  forgot(@Body() dto: EmailDto) {
    return this.authService.forgotPassword(dto.email);
  }

  @Post('change-password')
  @HttpCode(200)
  @ApiOperation({ summary: 'Đổi mật khẩu' })
  async changePassword(@Req() req: Request, @Body() dto: ChangePasswordDto) {
    const { sub, sid } = req['user']; // payload của access token
    return this.authService.changePassword(sub, sid, {
      currentPassword: dto.currentPassword,
      newPassword: dto.newPassword,
    });
  }

  @Get('sessions/history')
  @ApiOperation({ summary: 'Lịch sử phiên đăng nhập' })
  history(@CurrentUser() u, @Query('before') before?: string) {
    return this.sessions.history(
      u.userId,
      20,
      before ? new Date(before) : undefined,
    );
  }
}
