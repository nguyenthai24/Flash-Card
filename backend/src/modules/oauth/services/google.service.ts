import { Injectable } from '@nestjs/common';
import { OAuthProfile, OAuthProvider } from '../types/oauth.type';
import { ConfigService } from '@nestjs/config/dist/config.service';

@Injectable()
export class GoogleProvider implements OAuthProvider {
  name = 'google';

  constructor(private config: ConfigService) {}

  authorizeUrl({
    state,
    challenge,
    redirectUri,
  }: {
    state: string;
    challenge: string;
    redirectUri: string;
  }) {
    const q = new URLSearchParams({
      client_id: this.config.getOrThrow('GOOGLE_CLIENT_ID'),
      redirect_uri: redirectUri,
      response_type: 'code',
      scope: 'openid email profile',
      state,
      code_challenge: challenge,
      code_challenge_method: 'S256',
    });

    const authorizeUrl = `https://accounts.google.com/o/oauth2/v2/auth?${q.toString()}`;

    return authorizeUrl;
  }

  async fetchProfile({
    code,
    verifier,
    redirectUri,
  }: {
    code: string;
    verifier: string;
    redirectUri: string;
  }): Promise<OAuthProfile> {
    const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code,
        client_id: this.config.getOrThrow('GOOGLE_CLIENT_ID'),
        client_secret: this.config.getOrThrow('GOOGLE_CLIENT_SECRET'),
        redirect_uri: redirectUri,
        grant_type: 'authorization_code',
        code_verifier: verifier,
      }),
    });
    if (!tokenRes.ok) throw new Error('google token exchange failed');
    const { access_token } = await tokenRes.json();

    const infoRes = await fetch(
      'https://openidconnect.googleapis.com/v1/userinfo',
      {
        headers: { Authorization: `Bearer ${access_token}` },
      },
    );
    if (!infoRes.ok) throw new Error('google userinfo failed');
    const u = await infoRes.json();

    return {
      provider: 'google',
      id: u.sub,
      email: u.email?.toLowerCase(),
      emailVerified: u.email_verified === true,
      name: u.name,
      avatar: u.picture,
    };
  }
}
