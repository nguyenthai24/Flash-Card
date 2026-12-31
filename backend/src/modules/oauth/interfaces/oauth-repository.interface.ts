import { OAuthProviderName } from '@/schemas/oauth.schema';

export interface OAuthAccountRecord {
  id: string;
  userId: string;
  provider: OAuthProviderName;
  providerUserId: string;
}

export interface CreateOAuthAccountData {
  userId: string;
  provider: OAuthProviderName;
  providerUserId: string;
}

export interface IOAuthRepository {
  findById(id: string): Promise<OAuthAccountRecord | null>;
  findByProviderAccount(
    provider: OAuthProviderName,
    providerUserId: string,
  ): Promise<OAuthAccountRecord | null>;
  findByUserId(userId: string): Promise<OAuthAccountRecord[]>;
  create(data: CreateOAuthAccountData): Promise<OAuthAccountRecord>;
  deleteByUserAndProvider(
    userId: string,
    provider: OAuthProviderName,
  ): Promise<boolean>;
}
