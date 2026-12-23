import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { OAUTH_REPOSITORY } from '@/common/constants/repository.constant';
import { OAuthAccount, OAuthAccountSchema } from '@/schemas/oauth.schema';
import { OauthController } from './oauth.controller';
import { OauthRepository } from './repositories/oauth.repository';
import { OauthService } from './oauth.service';
import { AuthModule } from '../auth/auth.module';
import { RedisModule } from '@/infrastructure/redis/redis.module';
import { GoogleProvider } from './services/google.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: OAuthAccount.name, schema: OAuthAccountSchema },
    ]),
    AuthModule,
    RedisModule,
  ],
  controllers: [OauthController],
  providers: [
    OauthService,
    OauthRepository,
    GoogleProvider,
    { provide: OAUTH_REPOSITORY, useExisting: OauthRepository },
  ],
  exports: [OAUTH_REPOSITORY],
})
export class OauthModule {}
