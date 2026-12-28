import { SessionService } from '@/modules/auth/services/session.service';
import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Reflector } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';
import { IS_PUBLIC_KEY } from '../decorators/public.decorator';
import { Request } from 'express';
import { JwtPayload } from '@/modules/auth/constants/auth.constans';

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(
    private reflector: Reflector,
    private jwt: JwtService,
    private config: ConfigService,
    private sessions: SessionService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    console.log('234');
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (isPublic) return true;
    console.log('Checking if route is public:', isPublic);
    const req = context.switchToHttp().getRequest<Request>();
    const token = req?.cookies?.access_token;
    const refreshToken = req?.cookies?.refresh_token;
    console.log('Access token:', token);
    console.log('Refresh token:', refreshToken);
    if (!token) throw new UnauthorizedException();
    let payload: JwtPayload;
    try {
      payload = await this.jwt.verifyAsync<JwtPayload>(token, {
        secret: this.config.getOrThrow('JWT_ACCESS_SECRET'),
      });
    } catch {
      throw new UnauthorizedException(); // sai chữ ký hoặc hết hạn
    }

    // Tuỳ chọn: bỏ nếu chấp nhận trễ tối đa 15 phút sau khi thu hồi
    // if (!(await this.sessions.exists(payload.sub, payload.sid)))
    //   throw new UnauthorizedException();

    req['user'] = { userId: payload.sub, sid: payload.sid }; // tương đương return của validate()
    return true;
  }
}
