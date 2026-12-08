import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { Request } from 'express';
import { JwtPayload } from '@/modules/auth/constants/auth.constans';

@Injectable()
export class JwtRefreshGuard implements CanActivate {
  constructor(
    private jwt: JwtService,
    private config: ConfigService,
  ) {}

  async canActivate(ctx: ExecutionContext): Promise<boolean> {
    const req = ctx.switchToHttp().getRequest<Request>();
    const token = req.cookies?.refresh_token;
    if (!token) throw new UnauthorizedException();

    try {
      const p = await this.jwt.verifyAsync<JwtPayload>(token, {
        secret: this.config.getOrThrow('JWT_REFRESH_SECRET'),
      });
      req['user'] = { sub: p.sub, sid: p.sid, refreshToken: token };
      return true;
    } catch {
      throw new UnauthorizedException();
    }
  }
}
