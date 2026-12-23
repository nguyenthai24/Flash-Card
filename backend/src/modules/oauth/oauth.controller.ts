import {
  Controller,
  Get,
  Param,
  Query,
  NotFoundException,
  Req,
  Res,
  Logger,
} from '@nestjs/common';
import type { Request, Response } from 'express';
import { OauthService } from './oauth.service';
import { Throttle } from '@nestjs/throttler';
import { createHash, randomBytes } from 'crypto';
import { OAuthProvider } from './types/oauth.type';
import { GoogleProvider } from './services/google.service';
import { ConfigService } from '@nestjs/config';
import { RedisService } from '@/infrastructure/redis/redis.service';
import { Public } from '@/common/decorators/public.decorator';
import { baseCookie, setAuthCookies } from '../auth/constants/auth.constans';

interface OAuthState {
  provider: string;
  verifier: string;
  next: string;
}

@Controller('oauth')
export class OauthController {
  private readonly logger = new Logger(OauthController.name);
  private readonly providers: Map<string, OAuthProvider>;

  constructor(
    google: GoogleProvider,
    private readonly oauthService: OauthService,
    private readonly config: ConfigService,
    private readonly redis: RedisService,
  ) {
    this.providers = new Map([[google.name, google]]);
  }

  private get client() {
    return this.config
      .getOrThrow<string>('app.frontendUrl')
      .replace(/\/+$/, '');
  }
  private redirectUri(name: string) {
    const apiUrl = this.config
      .getOrThrow<string>('app.apiUrl')
      .replace(/\/+$/, '');
    return `${apiUrl}/oauth/${name}/callback`;
  }

  private get stateCookiePath() {
    return new URL(this.redirectUri('google')).pathname.replace(
      /\/google\/callback$/,
      '',
    );
  }

  @Public()
  @Throttle({ default: { limit: 20, ttl: 60_000 } })
  @Get(':provider')
  async start(
    @Param('provider') name: string,
    @Query('next') next: string,
    @Res() res: Response,
  ) {
    const provider = this.providers.get(name);
    if (!provider) throw new NotFoundException();

    const state = randomBytes(32).toString('base64url');
    const verifier = randomBytes(32).toString('base64url');
    const challenge = createHash('sha256').update(verifier).digest('base64url');

    await this.redis.set(
      `oauth:${state}`,
      { provider: name, verifier, next: safeNext(next) },
      600,
    );
    res.cookie('oauth_state', state, {
      ...baseCookie,
      path: this.stateCookiePath,
      maxAge: 600_000,
    });
    res.redirect(
      provider.authorizeUrl({
        state,
        challenge,
        redirectUri: this.redirectUri(name),
      }),
    );
  }

  @Public()
  @Get(':provider/callback')
  async callback(
    @Param('provider') name: string,
    @Query() q: { code?: string; state?: string; error?: string },
    @Req() req: Request,
    @Res() res: Response,
  ) {
    const fail = (reason: string) =>
      res.redirect(`${this.client}/login?error=${reason}`);
    const provider = this.providers.get(name);
    if (!provider) throw new NotFoundException();

    res.clearCookie('oauth_state', {
      ...baseCookie,
      path: this.stateCookiePath,
    });
    if (
      q.error ||
      typeof q.code !== 'string' ||
      !q.code ||
      typeof q.state !== 'string' ||
      !/^[A-Za-z0-9_-]{43}$/.test(q.state)
    )
      return fail('oauth_denied');
    if (req.cookies?.oauth_state !== q.state) return fail('oauth_state');

    const saved = await this.redis.getDel<OAuthState>(`oauth:${q.state}`);
    if (!saved) return fail('oauth_expired');
    if (saved.provider !== name || typeof saved.verifier !== 'string') {
      return fail('oauth_state');
    }

    try {
      const profile = await provider.fetchProfile({
        code: q.code,
        verifier: saved.verifier,
        redirectUri: this.redirectUri(name),
      });
      if (profile.provider !== name) throw new Error('OAuth provider mismatch');
      const session = await this.oauthService.loginWithOAuth(profile, req);
      setAuthCookies(res, session);
      return res.redirect(`${this.client}${safeNext(saved.next)}`);
    } catch (error: unknown) {
      this.logger.error(
        `OAuth login failed for ${name}: ${error instanceof Error ? error.name : 'unknown error'}`,
      );
      return fail('oauth_failed');
    }
  }
}
const safeNext = (n?: string) =>
  typeof n === 'string' &&
  /^\/(?!\/)/.test(n) &&
  !n.includes('\\') &&
  !Array.from(n).some(
    (char) => char.charCodeAt(0) < 32 || char.charCodeAt(0) === 127,
  )
    ? n
    : '/';
