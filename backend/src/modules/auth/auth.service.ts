import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  HttpException,
  HttpStatus,
  Inject,
  Injectable,
  InternalServerErrorException,
  Logger,
  NotFoundException,
  ServiceUnavailableException,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import * as argon2 from 'argon2';
import {
  createHash,
  randomBytes,
  randomInt,
  randomUUID,
  timingSafeEqual,
} from 'node:crypto';

import { ErrorCode } from '@/common/constants/error-code.constant';
import { AUTH_REPOSITORY } from '@/common/constants/repository.constant';
import { UserRole } from '@/common/shares/enums';
import { RedisService } from '@/infrastructure/redis/redis.service';
import {
  AuthUserRecord,
  IAuthRepository,
  OAuthAccountRecord,
} from './interfaces/auth-repository.interface';
// import { AuthEmailService } from './auth-email.service';
import { RegisterDto } from './dto/request/register.dto';
import { generateOTP, sha256 } from '@/utils';
import {
  FIVE_MINUTE,
  REDIS_KEY,
  TEN_MINUTE,
} from '@/infrastructure/redis/redis.constants';
import { MailService } from '../mail/mail.service';
import { DeviceInfo, SessionService } from './services/session.service';
import { TokenService } from './services/token.service';
import {
  AuthSession,
  JwtPayload,
  REFRESH_TTL_REMEMBER_SEC,
  REFRESH_TTL_SESSION_SEC,
  // RESET_TTL_SEC,
} from './constants/auth.constans';
import { Request } from 'express';

const VERIFICATION_CODE_TTL_MS = 10 * 60 * 1000;
const RESET_TOKEN_TTL_MS = 30 * 60 * 1000;
// const RESEND_COOLDOWN_SECONDS = 45;
const LOGIN_LOCK_THRESHOLD = 5;
const LOGIN_LOCK_MS = 15 * 60 * 1000;
const RESEND_COOLDOWN_SECONDS = 60;

type OAuthProvider = OAuthAccountRecord['provider'];
type AccessClaims = {
  sub: string;
  email: string;
  role: UserRole;
  sid: string;
  ver: number;
};
type RefreshClaims = { sub: string; sid: string; ver: number; type: 'refresh' };
type OAuthProfile = {
  id: string;
  email: string;
  name: string;
  avatar?: string;
};

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);
  private dummyHash: string;
  private clientUrl: string;

  constructor(
    @Inject(AUTH_REPOSITORY)
    private readonly authRepository: IAuthRepository,
    private readonly jwtService: JwtService,
    private readonly config: ConfigService,
    private readonly redis: RedisService,
    private readonly tokenService: TokenService,
    private readonly sessionService: SessionService,
    // private readonly emailService: AuthEmailService,
    private readonly mailService: MailService,
  ) {
    this.clientUrl = config.getOrThrow('CLIENT_URL');
  }

  async onModuleInit() {
    this.dummyHash = await argon2.hash('dummy-password-for-timing');
  }

  // ---------- phiên ----------
  async startSession(
    userId: string,
    req: Request,
    rememberMe: boolean,
  ): Promise<AuthSession> {
    const sessionId = randomUUID();
    const ttl = rememberMe ? REFRESH_TTL_REMEMBER_SEC : REFRESH_TTL_SESSION_SEC;
    const expiresAt = new Date(Date.now() + ttl * 1000);
    const tokens = await this.tokenService.sign({
      userId,
      sessionId,
      rememberMe,
      expiresAt,
    });

    await this.sessionService.createSession({
      userId,
      sessionId,
      tokenHash: sha256(tokens.refreshToken),
      rememberMe,
      expiresAt,
      req,
    });
    return { tokens, rememberMe, expiresAt };
  }

  assertCanLogin(user: {
    email_verified_at?: Date | null;
    must_reset_password?: boolean;
  }) {
    if (!user.email_verified_at)
      throw new ForbiddenException({
        message: 'Email chưa được xác minh.',
        code: ErrorCode.EMAIL_NOT_VERIFIED,
      });
    if (user.must_reset_password)
      throw new ForbiddenException({
        message: 'Người dùng cần đặt lại mật khẩu.',
        code: ErrorCode.MUST_RESET_PASSWORD,
      });
  }

  // Đăng ký người dùng mới
  async register(dto: RegisterDto): Promise<any> {
    const { email, password, re_password } = dto;

    if (password !== re_password) {
      throw new BadRequestException({
        message: 'Mật khẩu nhập lại chưa khớp.',
      });
    }
    const passwordHash = await argon2.hash(password);
    const existingUser = await this.authRepository.findByEmail(email);
    if (existingUser?.email) {
      throw new ConflictException({
        message: 'Người dùng này đã tồn tại.',
      });
    }

    if (existingUser) {
      // Email đã đăng ký nhưng chưa xác minh: người đang đăng ký lúc này
      // là người sẽ chứng minh sở hữu email bằng OTP, nên ghi đè mật khẩu cũ.
      // (chặn kẻ xấu đăng ký trước bằng email của người khác)
      await this.authRepository.update(existingUser.id, {
        password: passwordHash,
      });
    } else {
      try {
        // Tạo người dùng mới
        await this.authRepository.create({
          email,
          password: passwordHash,
        });
      } catch (err: any) {
        // Hai request cùng lúc: unique index trên email chặn request thứ hai
        if (err?.code === 11000) {
          throw new ConflictException({
            message: 'Người dùng này đã tồn tại.',
          });
        }
        throw err;
      }
    }

    await this.issueOtp(email);

    return {
      data: { email },
      message: 'Vui lòng nhập mã OTP đã gửi đến email.',
    };
  }

  // Dùng chung cho register và resend
  async issueOtp(email: string): Promise<void> {
    const cooldownKey = `otp-cooldown:${email}`;
    if (await this.redis.get(cooldownKey)) return; // đã gửi trong 60s qua, bỏ qua

    const otp = generateOTP(); // phải dùng crypto.randomInt(100000, 1000000)
    const key = REDIS_KEY.VERIFICATION(email);

    await this.redis.set(key, sha256(otp), TEN_MINUTE); // lưu hash, không lưu OTP thô
    await this.redis.delete(`${key}:attempts`);
    await this.redis.set(cooldownKey, '1', 60);

    // Gửi ở nền: mail lỗi không làm hỏng đăng ký, người dùng bấm "gửi lại"
    void this.mailService
      .sendUserConfirmation(email, otp)
      .catch((e) => this.logger.error(`Gửi OTP thất bại: ${e.message}`));
  }

  // Xác minh email bằng mã OTP
  async verifyOtp(email: string, otp: string): Promise<void> {
    const key = REDIS_KEY.VERIFICATION(email);
    const attemptsKey = `${key}:attempts`;
    const invalid = new BadRequestException({
      message: 'Mã OTP không đúng hoặc đã hết hạn.',
    });

    const stored = await this.redis.get<string>(key);
    if (!stored) throw invalid;

    const withinAttemptLimit = await this.redis.incrementAndCheckLimit(
      attemptsKey,
      key,
      5,
      TEN_MINUTE,
    );
    if (!withinAttemptLimit) throw invalid;

    const ok = timingSafeEqual(Buffer.from(stored), Buffer.from(sha256(otp)));
    if (!ok) throw invalid;

    await this.redis.delete(key);
    await this.redis.delete(attemptsKey);
    await this.authRepository.findByConditionAndUpdate(
      { email },
      { email_verified_at: new Date() },
    ); // set email_verified_at = now
  }

  // async resendVerification(emailInput: string): Promise<any> {
  //   const email = emailInput.trim();
  //   const response = {
  //     data: null,
  //     message: 'Nếu tài khoản cần xác minh, mã OTP sẽ được gửi đến email.',
  //   };
  //   const user = await this.authRepository.findByEmail(email);
  //   if (!user || user.email_verified_at) return response;

  //   const cooldownKey = `flashcard:auth:verification-resend:${email}`;

  //   const acquired = await this.redis.setIfNotExists(
  //     cooldownKey,
  //     1,
  //     RESEND_COOLDOWN_SECONDS,
  //   );

  //   if (!acquired) {
  //     throw new BadRequestException({
  //       message: 'Vui lòng chờ trước khi yêu cầu gửi lại mã OTP.',
  //     });
  //   }

  //   const otp = generateOTP();
  //   const verificationKey = REDIS_KEY.VERIFICATION(email);
  //   await this.redis.set(verificationKey, otp, TEN_MINUTE);

  //   await this.mailService.sendUserConfirmation(user, otp);

  //   return {
  //     data: null,
  //     message: 'Mã OTP đã được gửi lại thành công',
  //   };
  // }

  // async login(
  //   emailInput: string,
  //   password: string,
  //   rememberMe: boolean,
  //   deviceInfo: DeviceInfo = {},
  // ): Promise<any> {
  //   const email = emailInput;

  //   // console.log(email, password, rememberMe);

  //   const user = await this.authRepository.findByEmail(email);

  //   let passwordMatches = false;

  //   if (user?.password) {
  //     passwordMatches = await argon2.verify(user.password, password);
  //   }

  //   console.log(`passwordMatches: ${passwordMatches}`);

  //   if (!user || !passwordMatches) {
  //     if (user) {
  //       if (user.must_reset_password)
  //         throw new BadRequestException({
  //           message: 'Yêu cầu đặt lại mật khẩu.',
  //           errorCode: ErrorCode.MUST_RESET_PASSWORD,
  //         });

  //       const attempts = user.failed_login_attempts + 1;

  //       console.log(`Failed login attempt ${attempts} for user ${user.id}`);
  //       await this.authRepository.update(user.id, {
  //         failed_login_attempts: attempts,
  //       });
  //     }

  //     throw new BadRequestException({
  //       message: 'Email hoặc mật khẩu chưa chính xác.',
  //       data: {
  //         attempts: user?.failed_login_attempts || 0,
  //       },
  //     });
  //   }

  //   if (!user.email_verified_at) {
  //     throw new ForbiddenException({
  //       code: ErrorCode.EMAIL_NOT_VERIFIED,
  //       message: 'Vui lòng xác minh email trước khi đăng nhập.',
  //     });
  //   }

  //   const sid = randomUUID();

  //   const { accessToken, refreshToken } = await this.tokenService.sign({
  //     sub: user.id,
  //     sid,
  //   });
  //   const tokenHash = sha256(refreshToken);

  //   await this.sessionService.create(user.id, sid, tokenHash, {
  //     ...deviceInfo,
  //     rememberMe,
  //   });

  //   return {
  //     data: { accessToken, refreshToken },
  //   };
  // }

  // async refresh(p: JwtPayload, oldToken: string) {
  //   const tokens = await this.tokenService.sign({ sub: p.sub, sid: p.sid });
  //   const r = await this.sessionService.rotate(
  //     p.sub,
  //     p.sid,
  //     sha256(oldToken),
  //     sha256(tokens.refreshToken),
  //   );
  //   if (r !== 'ok') throw new UnauthorizedException(); // 'reuse' đã bị xoá phiên trong Lua
  //   return tokens;
  // }

  // async logout(
  //   userId: string,
  //   sessionId: string,
  // ): Promise<{ data: null; message: string }> {
  //   await this.sessionService.revoke(userId, sessionId);
  //   return { data: null, message: 'Đã đăng xuất.' };
  // }

  // async requestPasswordReset(
  //   emailInput: string,
  // ): Promise<{ data: null; message: string }> {
  //   const user = await this.authRepository.findByEmail(emailInput);
  //   if (user) {
  //     const token = this.createOneTimeToken();
  //     const key = `pwreset:${this.hash(token)}`;

  //     // 1 User chỉ có 1 token còn hiệu lực tại 1 thời điểm

  //     const oldKey = (await this.redis.get(
  //       `pwreset-user:${user.id}`,
  //     )) as string;
  //     if (oldKey) await this.redis.delete(oldKey);

  //     // Đặt token mới trong Redis
  //     await this.redis.set(key, user.id, RESET_TTL_SEC);
  //     await this.redis.set(`pwreset-user:${user.id}`, key, RESET_TTL_SEC);

  //     // Gửi email chứa liên kết đặt lại mật khẩu cho người dùng
  //     await this.mailService.sendPasswordResetEmail(
  //       user.email,
  //       `${this.config.get('CLIENT_URL')}/auth/reset-password?token=${token}`,
  //     );
  //   }

  //   return {
  //     data: null,
  //     message: 'Vui lòng kiểm tra email để đặt lại mật khẩu.',
  //   };
  // }

  async resetPassword(
    token: string,
    password: string,
    rePassword: string,
  ): Promise<{ data: null; message: string }> {
    const userId = (await this.redis.getDel(
      `pwreset:${this.hash(token)}`,
    )) as string;
    if (!userId) {
      throw new BadRequestException(
        ErrorCode.INVALID_RESET_PASSWORD,
        'Liên kết đặt lại mật khẩu không hợp lệ hoặc đã hết hạn.',
      );
    }

    // Cập nhật mật khẩu cho người dùng
    await this.authRepository.update(userId, {
      password: this.hash(password),
    });
    await this.redis.delete(`pwreset-user:${userId}`);
    await this.sessionService.revokeAll(userId);

    return { data: null, message: 'Mật khẩu đã được cập nhật.' };
  }

  async getProfile(
    userId: string,
  ): Promise<{ data: ReturnType<AuthService['toPublicUser']> }> {
    const user = await this.authRepository.findById(userId);
    if (!user) throw new UnauthorizedException();
    return { data: this.toPublicUser(user) };
  }

  async validateAccessClaims(
    claims: AccessClaims,
  ): Promise<AuthUserRecord | null> {
    const user = await this.authRepository.findById(claims.sub);
    // if (
    //   !user ||
    //   user.token_version !== claims.ver ||
    //   !user.refresh_sessions.some(
    //     (session) =>
    //       session.id === claims.sid && session.expiresAt.getTime() > Date.now(),
    //   )
    // ) {
    //   return null;
    // }
    return user;
  }

  createOAuthState(): string {
    return this.createOneTimeToken();
  }

  getOAuthAuthorizationUrl(provider: OAuthProvider, state: string): string {
    const clientId = this.oauthConfig(provider).clientId;
    const redirectUri = this.oauthRedirectUri(provider);
    const callback = encodeURIComponent(redirectUri);
    const encodedState = encodeURIComponent(state);
    const scopes: Record<OAuthProvider, string> = {
      google: 'openid email profile',
      facebook: 'email public_profile',
      github: 'read:user user:email',
    };
    const scope = encodeURIComponent(scopes[provider]);
    const urls: Record<OAuthProvider, string> = {
      google: `https://accounts.google.com/o/oauth2/v2/auth?response_type=code&client_id=${encodeURIComponent(clientId)}&redirect_uri=${callback}&scope=${scope}&state=${encodedState}`,
      facebook: `https://www.facebook.com/v20.0/dialog/oauth?response_type=code&client_id=${encodeURIComponent(clientId)}&redirect_uri=${callback}&scope=${scope}&state=${encodedState}`,
      github: `https://github.com/login/oauth/authorize?response_type=code&client_id=${encodeURIComponent(clientId)}&redirect_uri=${callback}&scope=${scope}&state=${encodedState}`,
    };
    return urls[provider];
  }

  getConfiguredOAuthProviders(): OAuthProvider[] {
    const providers: OAuthProvider[] = ['google', 'facebook', 'github'];
    return providers.filter((provider) => {
      const { clientId, clientSecret } = this.oauthConfigValues(provider);
      return Boolean(clientId && clientSecret);
    });
  }

  async loginWithOAuth(
    provider: OAuthProvider,
    code: string,
  ): Promise<{
    data: ReturnType<AuthService['toPublicUser']>;
    accessToken: string;
    refreshToken: string;
    refreshCookieMaxAge?: number;
  }> {
    const profile = await this.fetchOAuthProfile(provider, code);
    let user = await this.authRepository.findByOAuthAccount(
      provider,
      profile.id,
    );
    // if (!user) {
    //   user = await this.authRepository.findByEmail(profile.email);
    //   if (user) {
    //     user = await this.authRepository.update(user.id, {
    //       oauth_accounts: [
    //         ...user.oauth_accounts,
    //         { provider, providerId: profile.id },
    //       ],
    //       email_verified_at: user.email_verified_at ?? new Date(),
    //     });
    //   } else {
    //     const name = profile.name.trim().split(/\s+/);
    //     const username = await this.uniqueUsername(profile.email.split('@')[0]);
    //     const password = await argon2.hash(randomBytes(32).toString('hex'));
    //     user = await this.authRepository.create({
    //       email: profile.email.toLowerCase(),
    //       username,
    //       first_name:
    //         (name[0]?.length ?? 0) >= 2 ? name[0].slice(0, 60) : 'FlashCard',
    //       last_name: name.slice(1).join(' ').slice(0, 60) || 'User',
    //       password,
    //       avatar: profile.avatar,
    //       email_verified_at: new Date(),
    //       oauth_accounts: [{ provider, providerId: profile.id }],
    //     });
    //   }
    // }
    if (!user)
      throw new UnauthorizedException('Không thể liên kết tài khoản OAuth.');
    return this.createSession(user, false);
  }

  getFrontendUrl(): string {
    return (
      this.config.get<string>('app.frontendUrl') ?? 'http://localhost:3010'
    );
  }

  accessTokenCookieOptions() {
    const domain = this.config.get<string>('auth.cookieDomain');
    return {
      httpOnly: true,
      secure: this.config.get<string>('app.environment') === 'production',
      sameSite:
        this.config.get<string>('app.environment') === 'production'
          ? ('none' as const)
          : ('lax' as const),
      path: '/',
      ...(domain ? { domain } : {}),
    };
  }

  refreshTokenCookieOptions() {
    return { ...this.accessTokenCookieOptions(), path: '/api/auth' };
  }

  private async createSession(
    user: AuthUserRecord,
    rememberMe: boolean,
  ): Promise<{
    data: ReturnType<AuthService['toPublicUser']>;
    accessToken: string;
    refreshToken: string;
    refreshCookieMaxAge?: number;
  }> {
    const sid = randomUUID();
    const now = Date.now();
    const durationDays = rememberMe ? 30 : 7;
    const expiresAt = new Date(now + durationDays * 24 * 60 * 60 * 1000);
    // const refreshToken = await this.jwtService.signAsync(
    //   { sub: user.id, sid, ver: user.token_version, type: 'refresh' },
    //   {
    //     secret: this.refreshSecret(),
    //     expiresIn: rememberMe ? '30d' : '7d',
    //   },
    // );
    // await this.authRepository.update(user.id, {
    //   refresh_sessions: [
    //     ...user.refresh_sessions.filter(
    //       (session) => session.expiresAt.getTime() > now,
    //     ),
    //     {
    //       id: sid,
    //       tokenHash: this.hash(refreshToken),
    //       expiresAt,
    //       rememberMe,
    //     },
    //   ],
    // });
    const accessToken = await this.signAccessToken(user, sid);
    return { data: this.toPublicUser(user), accessToken, refreshToken: '2' };
  }

  private signAccessToken(user: AuthUserRecord, sid: string): Promise<string> {
    return this.jwtService.signAsync({
      sub: user.id,
      email: user.email,
      role: user.role,
      sid,
      // ver: user.token_version,
    });
  }

  private async uniqueUsername(seed: string): Promise<string> {
    const base =
      seed
        .toLowerCase()
        .replace(/[^a-z0-9_]/g, '')
        .slice(0, 24) || 'learner';
    let username = base;
    let suffix = 0;
    while (await this.authRepository.findByUsername(username)) {
      suffix += 1;
      username = `${base}${suffix}`;
    }
    return username;
  }

  private async fetchOAuthProfile(
    provider: OAuthProvider,
    code: string,
  ): Promise<OAuthProfile> {
    const { clientId, clientSecret } = this.oauthConfig(provider);
    const redirectUri = this.oauthRedirectUri(provider);
    let accessToken: string;
    let profile: OAuthProfile;

    if (provider === 'google') {
      const tokens = await this.fetchJson<{ access_token: string }>(
        'https://oauth2.googleapis.com/token',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams({
            code,
            client_id: clientId,
            client_secret: clientSecret,
            redirect_uri: redirectUri,
            grant_type: 'authorization_code',
          }),
        },
      );
      accessToken = tokens.access_token;
      const data = await this.fetchJson<{
        sub: string;
        email: string;
        email_verified: boolean;
        name: string;
        picture?: string;
      }>('https://openidconnect.googleapis.com/v1/userinfo', {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      if (!data.email_verified)
        throw new UnauthorizedException('Email OAuth chưa được xác minh.');
      profile = {
        id: data.sub,
        email: data.email,
        name: data.name,
        avatar: data.picture,
      };
    } else if (provider === 'github') {
      const tokens = await this.fetchJson<{ access_token: string }>(
        'https://github.com/login/oauth/access_token',
        {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            code,
            client_id: clientId,
            client_secret: clientSecret,
            redirect_uri: redirectUri,
          }),
        },
      );
      accessToken = tokens.access_token;
      const [data, emails] = await Promise.all([
        this.fetchJson<{
          id: number;
          name: string | null;
          login: string;
          avatar_url: string;
        }>('https://api.github.com/user', {
          headers: {
            Authorization: `Bearer ${accessToken}`,
            Accept: 'application/vnd.github+json',
          },
        }),
        this.fetchJson<
          { email: string; primary: boolean; verified: boolean }[]
        >('https://api.github.com/user/emails', {
          headers: {
            Authorization: `Bearer ${accessToken}`,
            Accept: 'application/vnd.github+json',
          },
        }),
      ]);
      const email = emails.find((item) => item.primary && item.verified)?.email;
      if (!email)
        throw new UnauthorizedException(
          'Tài khoản GitHub cần email chính đã xác minh.',
        );
      profile = {
        id: String(data.id),
        email,
        name: data.name || data.login,
        avatar: data.avatar_url,
      };
    } else {
      const tokens = await this.fetchJson<{ access_token: string }>(
        `https://graph.facebook.com/v20.0/oauth/access_token?${new URLSearchParams(
          {
            code,
            client_id: clientId,
            client_secret: clientSecret,
            redirect_uri: redirectUri,
          },
        )}`,
      );
      const data = await this.fetchJson<{
        id: string;
        name: string;
        email?: string;
        picture?: { data?: { url?: string } };
      }>(
        `https://graph.facebook.com/me?fields=id,name,email,picture&access_token=${encodeURIComponent(tokens.access_token)}`,
      );
      if (!data.email)
        throw new UnauthorizedException(
          'Facebook không cung cấp email cho tài khoản này.',
        );
      profile = {
        id: data.id,
        email: data.email,
        name: data.name,
        avatar: data.picture?.data?.url,
      };
    }
    return profile;
  }

  private async fetchJson<T>(url: string, init?: RequestInit): Promise<T> {
    let response: Response;
    try {
      response = await fetch(url, init);
    } catch {
      throw new UnauthorizedException(
        'Không thể kết nối với nhà cung cấp OAuth.',
      );
    }
    if (!response.ok) {
      throw new UnauthorizedException(
        'Không thể xác thực với nhà cung cấp OAuth.',
      );
    }
    return (await response.json()) as T;
  }

  private oauthConfig(provider: OAuthProvider): {
    clientId: string;
    clientSecret: string;
  } {
    const { clientId, clientSecret } = this.oauthConfigValues(provider);
    if (!clientId || !clientSecret) {
      throw new HttpException(
        {
          code: 'OAUTH_NOT_CONFIGURED',
          message: `OAuth ${provider} chưa được cấu hình.`,
        },
        HttpStatus.SERVICE_UNAVAILABLE,
      );
    }
    return { clientId, clientSecret };
  }

  private oauthConfigValues(provider: OAuthProvider): {
    clientId: string | undefined;
    clientSecret: string | undefined;
  } {
    const prefix = `oauth.${provider}`;
    const clientId = this.config.get<string>(`${prefix}.clientId`);
    const clientSecret = this.config.get<string>(`${prefix}.clientSecret`);
    return { clientId, clientSecret };
  }

  private oauthRedirectUri(provider: OAuthProvider): string {
    const configured = this.config.get<string>(`oauth.${provider}.callbackUrl`);
    return (
      configured ??
      `${this.config.get<string>('app.apiUrl') ?? 'http://localhost:3000/api'}/oauth/${provider}/callback`
    );
  }

  private refreshSecret(): string {
    return this.config.getOrThrow<string>('jwt.refreshSecret');
  }

  // private createVerificationCode(): string {
  //   return randomInt(0, 1_000_000).toString().padStart(6, '0');
  // }

  private createOneTimeToken(): string {
    return randomBytes(32).toString('base64url');
  }

  private hash(value: string): string {
    return createHash('sha256').update(value).digest('hex');
  }

  private invalidRefreshToken(): UnauthorizedException {
    return new UnauthorizedException({
      code: 'INVALID_REFRESH_TOKEN',
      message: 'Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.',
    });
  }

  private authError(
    code: string,
    message: string,
    status: HttpStatus,
  ): HttpException {
    return new HttpException({ code, message }, status);
  }

  private toPublicUser(user: AuthUserRecord) {
    return {
      id: user.id,
      email: user.email,
      username: user.username,
      first_name: user.first_name,
      last_name: user.last_name,
      avatar: user.avatar,
      role: user.role,
      email_verified_at: user.email_verified_at,
    };
  }
}
