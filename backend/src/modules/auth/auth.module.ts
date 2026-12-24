import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { MongooseModule } from '@nestjs/mongoose';
import { SessionService } from './services/session.service';
import { TokenService } from './services/token.service';

import { AUTH_REPOSITORY } from '@/common/constants/repository.constant';
import { User, UserSchema } from '@/schemas/user.schema';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { AuthRepository } from './repositories/auth.repository';
import { MailModule } from '../mail/mail.module';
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
    JwtModule.register({}),
    MongooseModule.forFeature([
      { name: User.name, schema: UserSchema },
      { name: DeviceSession.name, schema: DeviceSessionSchema },
    ]),
  ],
  controllers: [AuthController],
  providers: [
    AuthService,
    TokenService,
    SessionService,
    JwtRefreshGuard,
    JwtAuthGuard,
    AuthRepository,

    { provide: AUTH_REPOSITORY, useExisting: AuthRepository },
  ],
  exports: [
    AUTH_REPOSITORY,
    AuthService,
    TokenService,
    SessionService,
    JwtAuthGuard,
    JwtModule,
  ],
})
export class AuthModule {}
