import {
  ConflictException,
  Inject,
  Injectable,
  NotFoundException,
  NotImplementedException,
  UnauthorizedException,
} from '@nestjs/common';
import { Request } from 'express';
import { mongo } from 'mongoose';

import { OAUTH_REPOSITORY } from '@/common/constants/repository.constant';
import { AuthService } from '../auth/auth.service';
import { AuthUserRecord } from '../auth/interfaces/auth-repository.interface';
import { CreateOauthDto } from './dto/create-oauth.dto';
import { UpdateOauthDto } from './dto/update-oauth.dto';
import { IOAuthRepository } from './interfaces/oauth-repository.interface';
import { OAuthProfile } from './types/oauth.type';

@Injectable()
export class OauthService {
  constructor(
    @Inject(OAUTH_REPOSITORY)
    private readonly oauthRepository: IOAuthRepository,
    private readonly authService: AuthService,
  ) {}

  // The profile must come from a server-side verified OAuth provider.
  async loginWithOAuth(profile: OAuthProfile, req: Request) {
    const email = profile.email?.trim().toLowerCase();
    if (
      !profile.provider?.trim() ||
      !profile.id?.trim() ||
      !email ||
      profile.emailVerified !== true
    ) {
      throw new UnauthorizedException(
        'Thông tin OAuth hoặc email chưa được xác minh.',
      );
    }

    const link = await this.oauthRepository.findByProviderAccount(
      profile.provider,
      profile.id,
    );
    let user: AuthUserRecord | null;

    if (link) {
      user = await this.authService.findUserForOAuthById(link.userId);
      if (!user) {
        throw new NotFoundException(
          'Không tìm thấy người dùng liên kết với OAuth.',
        );
      }
      this.authService.assertCanLogin(user);
    } else {
      user = await this.authService.findUserForOAuthByEmail(email);
      if (!user) {
        user = await this.createOAuthUser(profile, email);
      }
      this.authService.assertCanLogin(user);

      try {
        await this.oauthRepository.create({
          userId: user.id,
          provider: profile.provider,
          providerUserId: profile.id,
        });
      } catch (error: unknown) {
        if (
          !(error instanceof mongo.MongoServerError) ||
          error.code !== 11000
        ) {
          throw error;
        }
        const existingLink = await this.oauthRepository.findByProviderAccount(
          profile.provider,
          profile.id,
        );
        if (!existingLink || existingLink.userId !== user.id) {
          throw new ConflictException(
            'Tài khoản OAuth đã được liên kết với người dùng khác.',
          );
        }
      }
    }

    return this.authService.startSession(user.id, req, true);
  }

  private async createOAuthUser(
    profile: OAuthProfile,
    email: string,
  ): Promise<AuthUserRecord> {
    const name = profile.name?.trim().slice(0, 60);
    try {
      return await this.authService.createUserForOAuth({
        email,
        first_name: name && name.length >= 2 ? name : undefined,
        avatar: profile.avatar,
      });
    } catch (error: unknown) {
      if (!(error instanceof mongo.MongoServerError) || error.code !== 11000) {
        throw error;
      }
      const user = await this.authService.findUserForOAuthByEmail(email);
      if (!user) {
        throw error;
      }
      return user;
    }
  }

  create(_dto: CreateOauthDto) {
    throw new NotImplementedException(
      'OAuth account creation is not implemented',
    );
  }

  findAll() {
    throw new NotImplementedException(
      'OAuth account listing is not implemented',
    );
  }

  findOne(_id: number) {
    throw new NotImplementedException(
      'OAuth account lookup is not implemented',
    );
  }

  update(_id: number, _dto: UpdateOauthDto) {
    throw new NotImplementedException(
      'OAuth account update is not implemented',
    );
  }

  remove(_id: number) {
    throw new NotImplementedException(
      'OAuth account removal is not implemented',
    );
  }
}
