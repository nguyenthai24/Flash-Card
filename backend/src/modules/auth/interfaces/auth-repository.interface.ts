import { UserRole } from '@/common/shares/enums';

export interface AuthSessionRecord {
  id: string;
  tokenHash: string;
  expiresAt: Date;
  rememberMe?: boolean;
}

export interface OAuthAccountRecord {
  provider: 'google' | 'facebook' | 'github';
  providerId: string;
}

// Dữ liệu nội bộ, chỉ dùng trong service. Không trả thẳng ra controller.
export interface AuthUserRecord {
  id: string;
  email: string;
  username?: string;
  first_name?: string;
  last_name?: string;
  password?: string;
  avatar?: string;
  role: UserRole;
  email_verified_at: Date | null;
  failed_login_attempts: number;
  must_reset_password: boolean;
}

export interface CreateAuthUserData {
  email: string;
  username?: string;
  first_name?: string;
  last_name?: string;
  password: string;
  avatar?: string;
  email_verified_at?: Date;
}

// Chỉ các trường người dùng được tự sửa từ trang profile
export type ProfileUpdateData = Partial<
  Pick<AuthUserRecord, 'first_name' | 'last_name' | 'avatar'>
>;

export type AuthUserUpdate = ProfileUpdateData &
  Partial<
    Pick<
      AuthUserRecord,
      | 'password'
      | 'email_verified_at'
      | 'failed_login_attempts'
      | 'must_reset_password'
    >
  >;

export interface IAuthRepository {
  findById(id: string): Promise<AuthUserRecord | null>;
  findByEmail(
    email: string,
    opts?: { withPassword?: boolean },
  ): Promise<AuthUserRecord | null>;
  findByUsername(username: string): Promise<AuthUserRecord | null>;
  findByOAuthAccount(
    provider: OAuthAccountRecord['provider'],
    providerId: string,
  ): Promise<AuthUserRecord | null>;
  create(data: CreateAuthUserData): Promise<AuthUserRecord>;
  update(id: string, data: AuthUserUpdate): Promise<AuthUserRecord | null>;
  updatePasswordById(id: string, passwordHash: string): Promise<boolean>;
  markEmailVerified(email: string): Promise<boolean>;
  registerFailedLogin(
    id: string,
    max: number,
  ): Promise<{ locked: boolean; remaining: number }>;
  resetFailedLogins(id: string): Promise<any>;
  setPasswordAfterReset(id: string, passwordHash: string): Promise<any>;
}
