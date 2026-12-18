import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { MongooseModule } from '@nestjs/mongoose';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { SessionService } from './services/session.service';
import { TokenService } from './services/token.service';

import { AUTH_REPOSITORY } from '@/common/constants/repository.constant';
import { User, UserSchema } from '@/schemas/user.schema';
import { AuthController } from './auth.controller';
// import { AuthEmailService } from './auth-email.service';
import { AuthService } from './auth.service';
import { AuthRepository } from './repositories/auth.repository';
import { MailModule } from '../mail/mail.module';
import { APP_GUARD } from '@nestjs/core';
import { JwtRefreshGuard } from '@/common/guards/jw-refresh.guard';
import { JwtAuthGuard } from '@/common/guards/jwt-auth.guard';
import {
  DeviceSession,
  DeviceSessionSchema,
} from '@/schemas/device-session.schema';

@Module({
  imports: [
    MailModule,
    ConfigModule,
    MongooseModule.forFeature([
      { name: User.name, schema: UserSchema },
      { name: DeviceSession.name, schema: DeviceSessionSchema },
    ]),
    JwtModule.register({}),
  ],
  controllers: [AuthController],
  providers: [
    AuthService,
    TokenService,
    SessionService,
    JwtRefreshGuard,
    // AuthEmailService,
    JwtAuthGuard,
    AuthRepository,
    // {
    //   provide: APP_GUARD,
    //   useClass: JwtAuthGuard,
    // },

    { provide: AUTH_REPOSITORY, useExisting: AuthRepository },
  ],
  exports: [AUTH_REPOSITORY, AuthService, JwtAuthGuard],
})
export class AuthModule {}
