import { BaseEntity } from '@/infrastructure/database/base/base.entity';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type OAuthAccountDocument = HydratedDocument<OAuthAccount>;

@Schema({ timestamps: true })
export class OAuthAccount extends BaseEntity {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  userId: Types.ObjectId;

  @Prop({ required: true }) provider: string;
  @Prop({ required: true }) providerUserId: string;
}
export const OAuthAccountSchema = SchemaFactory.createForClass(OAuthAccount);

OAuthAccountSchema.index({ provider: 1, providerUserId: 1 }, { unique: true });
OAuthAccountSchema.index({ userId: 1 }); // chỉ khai báo ở đây, không thêm index: true ở @Prop để tránh trùng
