import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';

import {
  OAuthAccount,
  OAuthAccountDocument,
  OAuthProviderName,
} from '@/schemas/oauth.schema';
import {
  CreateOAuthAccountData,
  IOAuthRepository,
  OAuthAccountRecord,
} from '../interfaces/oauth-repository.interface';

@Injectable()
export class OauthRepository implements IOAuthRepository {
  constructor(
    @InjectModel(OAuthAccount.name)
    private readonly oauthAccountModel: Model<OAuthAccount>,
  ) {}

  private toRecord(account: OAuthAccountDocument): OAuthAccountRecord {
    return {
      id: account._id.toString(),
      userId: account.userId.toString(),
      provider: account.provider,
      providerUserId: account.providerUserId,
    };
  }

  async findById(id: string): Promise<OAuthAccountRecord | null> {
    const account = await this.oauthAccountModel.findById(id).exec();
    return account ? this.toRecord(account) : null;
  }

  async findByProviderAccount(
    provider: OAuthProviderName,
    providerUserId: string,
  ): Promise<OAuthAccountRecord | null> {
    const account = await this.oauthAccountModel
      .findOne({ provider, providerUserId })
      .exec();
    return account ? this.toRecord(account) : null;
  }

  async findByUserId(userId: string): Promise<OAuthAccountRecord[]> {
    const accounts = await this.oauthAccountModel
      .find({ userId: new Types.ObjectId(userId) })
      .exec();
    return accounts.map((account) => this.toRecord(account));
  }

  async create(data: CreateOAuthAccountData): Promise<OAuthAccountRecord> {
    const account = await this.oauthAccountModel.create({
      ...data,
      userId: new Types.ObjectId(data.userId),
    });
    return this.toRecord(account);
  }

  async deleteByUserAndProvider(
    userId: string,
    provider: OAuthProviderName,
  ): Promise<boolean> {
    const result = await this.oauthAccountModel.deleteOne({
      userId: new Types.ObjectId(userId),
      provider,
    });
    return result.deletedCount === 1;
  }
}
