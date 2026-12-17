import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config/dist/config.service';
import { JwtService } from '@nestjs/jwt/dist/jwt.service';
import { ACCESS_TTL_SEC } from '../constants/auth.constans';

interface IPayloadToken {
  userId: string;
  sessionId: string;
  rememberMe: boolean;
  expiresAt: Date;
}

@Injectable()
export class TokenService {
  constructor(
    private jwt: JwtService,
    private config: ConfigService,
  ) {}

  async sign(payload: IPayloadToken) {
    const expiresIn = Math.floor(payload.expiresAt.getTime() / 1000);
    const [accessToken, refreshToken] = await Promise.all([
      this.jwt.signAsync(
        { sub: payload.userId, sid: payload.sessionId },
        {
          secret: this.config.getOrThrow('JWT_ACCESS_SECRET'),
          expiresIn: ACCESS_TTL_SEC,
        },
      ),
      this.jwt.signAsync(
        {
          sub: payload.userId,
          sid: payload.sessionId,
          rm: payload.rememberMe,
          exp: expiresIn,
        },
        {
          // exp trong payload, không dùng expiresIn
          secret: this.config.getOrThrow('JWT_REFRESH_SECRET'),
        },
      ),
    ]);
    return { accessToken, refreshToken };
  }
}
