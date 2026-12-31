import { OAuthProviderName } from '@/schemas/oauth.schema';

// oauth/oauth.types.ts
export interface OAuthProfile {
  provider: OAuthProviderName;
  id: string;
  email?: string;
  emailVerified: boolean;
  name?: string;
  avatar?: string;
}

export interface OAuthProvider {
  name: string;
  authorizeUrl(p: {
    state: string;
    challenge: string;
    redirectUri: string;
  }): string;
  fetchProfile(p: {
    code: string;
    verifier: string;
    redirectUri: string;
  }): Promise<OAuthProfile>;
}
