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
  RefreshPayload,
  RESET_TTL_SEC,
  // RESET_TTL_SEC,
} from './constants/auth.constans';
import { Request } from 'express';
import { LoginDto } from './dto/request/login.dto';

const VERIFICATION_CODE_TTL_MS = 10 * 60 * 1000;
const RESET_TOKEN_TTL_MS = 30 * 60 * 1000;
// const RESEND_COOLDOWN_SECONDS = 45;
const LOGIN_LOCK_THRESHOLD = 5;
const LOGIN_LOCK_MS = 15 * 60 * 1000;
const RESEND_COOLDOWN_SECONDS = 60;

// type OAuthProvider = OAuthAccountRecord['provider'];
// type AccessClaims = {
//   sub: string;
//   email: string;
//   role: UserRole;
//   sid: string;
//   ver: number;
// };
// type RefreshClaims = { sub: string; sid: string; ver: number; type: 'refresh' };
// type OAuthProfile = {
//   id: string;
//   email: string;
//   name: string;
//   avatar?: string;
// };

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);
  private dummyHash: string;
  private clientUrl: string;
  private static readonly MAX_FAILED = 5;

  constructor(
    @Inject(AUTH_REPOSITORY)
    private readonly authRepository: IAuthRepository,
    private readonly config: ConfigService,
    private readonly redis: RedisService,
    private readonly tokenService: TokenService,
    private readonly sessionService: SessionService,
    // private readonly emailService: AuthEmailService,
    private readonly mailService: MailService,
  ) {
    this.clientUrl =
      config.get<string>('CLIENT_URL') ??
      config.getOrThrow<string>('app.frontendUrl');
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

  findUserForOAuthById(id: string): Promise<AuthUserRecord | null> {
    return this.authRepository.findById(id);
  }

  findUserForOAuthByEmail(email: string): Promise<AuthUserRecord | null> {
    return this.authRepository.findByEmail(email);
  }

  async createUserForOAuth(data: {
    email: string;
    first_name?: string;
    avatar?: string;
  }): Promise<AuthUserRecord> {
    // The user schema requires a password even for OAuth-only accounts.
    const password = await argon2.hash(randomBytes(32).toString('hex'));
    return this.authRepository.create({
      ...data,
      password,
      email_verified_at: new Date(),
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

    const verified = await this.authRepository.markEmailVerified(email);
    if (!verified) throw invalid;

    await this.redis.delete(key);
    await this.redis.delete(attemptsKey);
  }

  async resendOtp(email: string): Promise<{ message: string }> {
    const user = await this.authRepository.findByEmail(email);

    // Chỉ gửi khi tài khoản tồn tại và chưa xác minh
    if (user && !user.email_verified_at) {
      await this.issueOtp(email);
    }

    // Luôn trả cùng một thông báo, dù email có tồn tại hay không
    return { message: 'Nếu email hợp lệ, mã OTP mới đã được gửi.' };
  }

  async login(dto: LoginDto, req: Request) {
    const { email, password, rememberMe } = dto;

    const user = await this.authRepository.findByEmail(email, {
      withPassword: true,
    });
    const ok = await argon2.verify(user?.password ?? this.dummyHash, password);

    console.log('Login attempt for email:', ok);

    console.log('user', user);

    if (user?.must_reset_password) {
      throw new ForbiddenException({
        message: 'Người dùng cần đặt lại mật khẩu.',
        code: ErrorCode.MUST_RESET_PASSWORD,
      });
    }

    if (!user || !user.password || !ok) {
      // Chỉ đếm với tài khoản có mật khẩu (tài khoản chỉ dùng Google thì bỏ qua)
      if (user?.password) {
        const { locked, remaining } =
          await this.authRepository.registerFailedLogin(
            user.id,
            AuthService.MAX_FAILED,
          );
        if (locked) {
          throw new ForbiddenException({
            message: 'Người dùng cần đặt lại mật khẩu.',
            code: ErrorCode.MUST_RESET_PASSWORD,
          });
        }
        throw new UnauthorizedException({
          message: 'Email hoặc mật khẩu không đúng.',
          code: ErrorCode.INVALID_CREDENTIALS,
          remaining_attempts: remaining,
        });
      }
      throw new UnauthorizedException({
        message: 'Email hoặc mật khẩu không đúng.',
        code: ErrorCode.INVALID_CREDENTIALS,
      });
    }

    if (user.failed_login_attempts > 0) {
      await this.authRepository.resetFailedLogins(user.id);
    }

    this.assertCanLogin(user); // email chưa xác minh (và must_reset đã chặn ở trên)

    const session = await this.startSession(user.id, req, rememberMe ?? false);

    console.log('User logged in:', session);
    return { user: { id: user.id, email: user.email }, session };
  }

  async refresh(p: RefreshPayload, oldToken: string): Promise<AuthSession> {
    const { sub: userId, sid: sessionId, rm: rememberMe } = p;
    const expiresAt = new Date(p.exp * 1000); // giữ nguyên hạn tuyệt đối
    const tokens = await this.tokenService.sign({
      userId,
      sessionId,
      rememberMe,
      expiresAt,
    });
    const r = await this.sessionService.rotate(
      p.sid,
      sha256(oldToken),
      sha256(tokens.refreshToken),
    );
    if (r !== 'ok')
      throw new ForbiddenException({
        message: 'Refresh Token không hợp lệ',
        code: ErrorCode.REFRESH_TOKEN_REUSED,
      });
    return { tokens, rememberMe: p.rm, expiresAt };
  }

  async getProfile(
    userId: string,
  ): Promise<{ data: ReturnType<AuthService['toPublicUser']> }> {
    const user = await this.authRepository.findById(userId);
    if (!user) throw new UnauthorizedException();
    return { data: this.toPublicUser(user) };
  }

  // ---------- quên mật khẩu ----------
  async forgotPassword(email: string): Promise<{ message: string }> {
    const generic = {
      message:
        'Nếu email tồn tại, chúng tôi đã gửi hướng dẫn đặt lại mật khẩu.',
    };

    const user = await this.authRepository.findByEmail(email);
    // Không tồn tại hoặc chưa xác minh: im lặng, vẫn trả kết quả giống nhau
    if (!user || !user.email_verified_at) return generic;

    const cooldownKey = `pwreset-cooldown:${email}`;
    if (await this.redis.get(cooldownKey)) return generic;
    await this.redis.set(cooldownKey, '1', RESEND_COOLDOWN_SECONDS);

    // Yêu cầu mới thì vô hiệu hoá token cũ của user này
    const userKey = `pwreset-user:${user.id}`;
    const oldHash = await this.redis.get<string>(userKey);
    if (oldHash) await this.redis.delete(`pwreset:${oldHash}`);

    const token = randomBytes(32).toString('base64url');
    const hash = sha256(token);
    await this.redis.set(`pwreset:${hash}`, user.id, RESET_TTL_SEC); // chỉ lưu hash
    await this.redis.set(userKey, hash, RESET_TTL_SEC);

    const link = `${this.clientUrl}/reset-password?token=${token}`;
    void this.mailService
      .sendResetPassword(email, link)
      .catch((e) => this.logger.error(`Gửi mail reset thất bại: ${e.message}`));

    return generic;
  }

  async resetPassword(
    token: string,
    newPassword: string,
  ): Promise<{ message: string }> {
    const invalid = new BadRequestException({
      message: 'Liên kết không hợp lệ hoặc đã hết hạn.',
    });

    // GETDEL: lấy và xoá trong một thao tác, token chỉ dùng được một lần
    const userId = await this.redis.getDel<string>(`pwreset:${sha256(token)}`);
    if (!userId) throw invalid;
    await this.redis.delete(`pwreset-user:${userId}`);

    const user = await this.authRepository.findById(userId);
    if (!user) throw invalid;

    await this.authRepository.update(userId, {
      password: await argon2.hash(newPassword),
      must_reset_password: false, // gỡ cờ bị buộc đặt lại
      failed_login_attempts: 0,
    });
    await this.sessionService.revokeAll(userId, 'password_reset'); // đăng xuất mọi thiết bị

    return { message: 'Đặt lại mật khẩu thành công, vui lòng đăng nhập.' };
  }

  // ---------- đổi mật khẩu (đã đăng nhập) ----------
  async changePassword(
    userId: string,
    currentSid: string,
    dto: { currentPassword: string; newPassword: string },
  ): Promise<{ message: string }> {
    const user = await this.authRepository.findById(userId);
    if (!user) throw new UnauthorizedException();

    if (!user.password) {
      throw new BadRequestException({
        message: 'Tài khoản chưa có mật khẩu, hãy dùng "Quên mật khẩu" để tạo.',
        code: ErrorCode.NO_PASSWORD_SET,
      });
    }
    // Dùng 400, không dùng 401/403, để FE không hiểu nhầm là hết phiên
    if (!(await argon2.verify(user.password, dto.currentPassword))) {
      throw new BadRequestException({
        message: 'Mật khẩu hiện tại không đúng.',
        code: ErrorCode.INVALID_CURRENT_PASSWORD,
      });
    }
    if (dto.currentPassword === dto.newPassword) {
      throw new BadRequestException({
        message: 'Mật khẩu mới phải khác mật khẩu cũ.',
        code: ErrorCode.PASSWORD_UNCHANGED,
      });
    }

    await this.authRepository.update(userId, {
      password: await argon2.hash(dto.newPassword),
    });
    // Đăng xuất các thiết bị khác, giữ thiết bị đang dùng
    await this.sessionService.revokeAll(userId, currentSid, 'password_change');

    return { message: 'Đổi mật khẩu thành công.' };
  }

  // ---------- đăng xuất và thiết bị ----------
  async logout(p: RefreshPayload): Promise<void> {
    await this.sessionService.revoke(p.sub, p.sid, 'logout');
  }

  async listSessions(userId: string, currentSid: string) {
    const rows = await this.sessionService.list(userId, currentSid);
    return {
      data: rows.map((r) => ({ ...r, isCurrent: r.sessionId === currentSid })),
    };
  }

  async revokeSession(userId: string, sessionId: string): Promise<void> {
    await this.sessionService.revoke(userId, sessionId, 'revoked');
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
