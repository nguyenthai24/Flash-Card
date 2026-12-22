import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  NotFoundException,
  Res,
} from '@nestjs/common';
import { OauthService } from './oauth.service';
import { CreateOauthDto } from './dto/create-oauth.dto';
import { UpdateOauthDto } from './dto/update-oauth.dto';
import { Throttle } from '@nestjs/throttler';
import { createHash, randomBytes } from 'crypto';
import { OAuthProvider } from './types/oauth.type';
import { GoogleProvider } from './services/google.service';
import { AuthService } from '../auth/auth.service';
import { ConfigService } from '@nestjs/config';

@Controller('oauth')
export class OauthController {
  private providers: Record<string, OAuthProvider>;

  constructor(
    google: GoogleProvider, // thêm github, facebook vào đây ở các bước sau
    private auth: AuthService,
    private config: ConfigService,
    @Inject(REDIS) private redis: Redis,
  ) {
    this.providers = { [google.name]: google };
  }

  private get client() {
    return this.config.getOrThrow<string>('CLIENT_URL');
  }
  private redirectUri(name: string) {
    return `${this.config.getOrThrow('API_URL')}/auth/oauth/${name}/callback`;
  }

  @Throttle({ default: { limit: 20, ttl: 60_000 } })
  @Get(':provider')
  async start(
    @Param('provider') name: string,
    @Query('next') next: string,
    @Res() res: Response,
  ) {
    const provider = this.providers[name];
    if (!provider) throw new NotFoundException();

    const state = randomBytes(32).toString('base64url');
    const verifier = randomBytes(32).toString('base64url');
    const challenge = createHash('sha256').update(verifier).digest('base64url');

    await this.redis.set(
      `oauth:${state}`,
      JSON.stringify({ provider: name, verifier, next: safeNext(next) }),
      'EX',
      600,
    );
    res.cookie('oauth_state', state, {
      ...baseCookie,
      path: '/auth/oauth',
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

  @Get(':provider/callback')
  async callback(
    @Param('provider') name: string,
    @Query() q: { code?: string; state?: string; error?: string },
    @Req() req: Request,
    @Res() res: Response,
  ) {
    const fail = (reason: string) =>
      res.redirect(`${this.client}/login?error=${reason}`);
    const provider = this.providers[name];
    if (!provider) throw new NotFoundException();

    res.clearCookie('oauth_state', { ...baseCookie, path: '/auth/oauth' });
    if (q.error || !q.code || !q.state) return fail('oauth_denied');
    if (req.cookies?.oauth_state !== q.state) return fail('oauth_state');

    const raw = await this.redis.getdel(`oauth:${q.state}`); // dùng 1 lần
    if (!raw) return fail('oauth_expired');
    const saved = JSON.parse(raw) as {
      provider: string;
      verifier: string;
      next: string;
    };
    if (saved.provider !== name) return fail('oauth_state');

    try {
      const profile = await provider.fetchProfile({
        code: q.code,
        verifier: saved.verifier,
        redirectUri: this.redirectUri(name),
      });
      const session = await this.auth.loginWithOAuth(profile, req);
      setAuthCookies(res, session);
      return res.redirect(`${this.client}${saved.next}`);
    } catch (e) {
      // log chi tiết ở BE, không đưa lên URL
      return fail('oauth_failed');
    }
  }
}
const safeNext = (n?: string) => (n && /^\/(?![/\\])/.test(n) ? n : '/');
