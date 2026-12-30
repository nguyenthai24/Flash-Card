import { BaseEntity } from '@/infrastructure/database/base/base.entity';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type OAuthAccountDocument = HydratedDocument<OAuthAccount>;

export const OAUTH_PROVIDERS = ['google', 'github', 'facebook'] as const;
export type OAuthProviderName = (typeof OAUTH_PROVIDERS)[number];

@Schema({ timestamps: true, collection: 'oauth_accounts' })
export class OAuthAccount extends BaseEntity {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  userId: Types.ObjectId;

  @Prop({ required: true, enum: OAUTH_PROVIDERS })
  provider: OAuthProviderName;

  @Prop({ required: true, trim: true })
  providerUserId: string;

  // Email provider trả về lúc liên kết, chỉ để hiển thị ("Google: a@gmail.com")
  @Prop({ lowercase: true, trim: true })
  email?: string;
}

export const OAuthAccountSchema = SchemaFactory.createForClass(OAuthAccount);

// Tra cứu lúc đăng nhập
OAuthAccountSchema.index({ provider: 1, providerUserId: 1 }, { unique: true });
// Mỗi user chỉ liên kết một tài khoản cho mỗi provider; index này cũng phục vụ truy vấn theo userId
OAuthAccountSchema.index({ userId: 1, provider: 1 }, { unique: true });
