export interface OAuthAccountRecord {
  id: string;
  userId: string;
  provider: string;
  providerUserId: string;
}

export interface CreateOAuthAccountData {
  userId: string;
  provider: string;
  providerUserId: string;
}

export interface IOAuthRepository {
  findById(id: string): Promise<OAuthAccountRecord | null>;
  findByProviderAccount(
    provider: string,
    providerUserId: string,
  ): Promise<OAuthAccountRecord | null>;
  findByUserId(userId: string): Promise<OAuthAccountRecord[]>;
  create(data: CreateOAuthAccountData): Promise<OAuthAccountRecord>;
  deleteByUserAndProvider(userId: string, provider: string): Promise<boolean>;
}
