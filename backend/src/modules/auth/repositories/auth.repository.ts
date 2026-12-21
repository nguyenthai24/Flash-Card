import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { User, UserDocument } from '@/schemas/user.schema';
import {
  AuthUserRecord,
  AuthUserUpdate,
  CreateAuthUserData,
  IAuthRepository,
  OAuthAccountRecord,
} from '../interfaces/auth-repository.interface';

@Injectable()
export class AuthRepository implements IAuthRepository {
  constructor(
    @InjectModel(User.name)
    private readonly userModel: Model<User>,
  ) {}

  private toRecord(user: UserDocument, withPassword = false): AuthUserRecord {
    return {
      id: user._id.toString(),
      email: user.email,
      username: user.username,
      first_name: user.first_name,
      last_name: user.last_name,
      ...(withPassword ? { password: user.password } : {}),
      avatar: user.avatar,
      role: user.role,
      email_verified_at: user.email_verified_at ?? null,
      failed_login_attempts: user.failed_login_attempts ?? 0,
      must_reset_password: user.must_reset_password ?? false,
    };
  }

  async findById(id: string): Promise<AuthUserRecord | null> {
    const user = await this.userModel
      .findById(id)
      .select('+must_reset_password')
      .exec();
    return user ? this.toRecord(user) : null;
  }

  async findByEmail(
    email: string,
    opts: { withPassword?: boolean } = {},
  ): Promise<AuthUserRecord | null> {
    const user = await this.userModel
      .findOne({ email: email.trim().toLowerCase() })
      .select(
        opts.withPassword
          ? '+must_reset_password +password'
          : '+must_reset_password',
      )
      .exec();
    return user ? this.toRecord(user, opts.withPassword) : null;
  }

  async findByUsername(username: string): Promise<AuthUserRecord | null> {
    const user = await this.userModel
      .findOne({ username })
      .select('+must_reset_password')
      .exec();
    return user ? this.toRecord(user) : null;
  }

  async findByOAuthAccount(
    provider: OAuthAccountRecord['provider'],
    providerId: string,
  ): Promise<AuthUserRecord | null> {
    const user = await this.userModel
      .findOne({ oauth_accounts: { $elemMatch: { provider, providerId } } })
      .select('+must_reset_password')
      .exec();
    return user ? this.toRecord(user) : null;
  }

  async create(data: CreateAuthUserData): Promise<AuthUserRecord> {
    const user = await this.userModel.create(data);
    return this.toRecord(user);
  }

  async update(
    id: string,
    data: AuthUserUpdate,
  ): Promise<AuthUserRecord | null> {
    const user = await this.userModel
      .findByIdAndUpdate(id, { $set: data }, { new: true, runValidators: true })
      .select('+must_reset_password')
      .exec();
    return user ? this.toRecord(user) : null;
  }

  async updatePasswordById(id: string, passwordHash: string): Promise<boolean> {
    const result = await this.userModel.updateOne(
      { _id: id },
      { $set: { password: passwordHash } },
    );
    return result.matchedCount === 1;
  }

  async markEmailVerified(email: string): Promise<boolean> {
    const r = await this.userModel.updateOne(
      { email: email.trim().toLowerCase(), email_verified_at: null },
      { $set: { email_verified_at: new Date() } },
    );
    return r.modifiedCount === 1;
  }

  async registerFailedLogin(
    id: string,
    max: number,
  ): Promise<{ locked: boolean; remaining: number }> {
    const u = await this.userModel
      .findByIdAndUpdate(
        id,
        { $inc: { failed_login_attempts: 1 } },
        { new: true },
      )
      .select('failed_login_attempts')
      .exec();

    const attempts = u?.failed_login_attempts ?? 0;

    if (attempts >= max) {
      await this.userModel.updateOne(
        { _id: id },
        { $set: { must_reset_password: true } },
      );
      return { locked: true, remaining: 0 };
    }
    return { locked: false, remaining: max - attempts };
  }

  resetFailedLogins(id: string) {
    return this.userModel.updateOne(
      { _id: id },
      { $set: { failed_login_attempts: 0 } },
    );
  }

  // Đặt lại mật khẩu xong thì gỡ cờ và xoá bộ đếm luôn
  setPasswordAfterReset(id: string, passwordHash: string) {
    return this.userModel.updateOne(
      { _id: id },
      {
        $set: {
          password: passwordHash,
          must_reset_password: false,
          failed_login_attempts: 0,
        },
      },
    );
  }
}
