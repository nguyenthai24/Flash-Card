import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type RevokeReason =
  'logout' | 'revoked' | 'reuse' | 'password_change' | 'password_reset';

export type DeviceSessionDocument = HydratedDocument<DeviceSession>;

@Schema({ timestamps: true, collection: 'device_sessions' })
export class DeviceSession {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  userId: Types.ObjectId;

  @Prop({ required: true, unique: true })
  sessionId: string;

  @Prop({ required: true, select: false })
  tokenHash: string; // sha256 của refresh token hiện tại

  @Prop({ trim: true, maxlength: 100 }) deviceName?: string;
  @Prop({ trim: true, maxlength: 50 }) browser?: string;
  @Prop({ trim: true, maxlength: 50 }) os?: string;
  @Prop({ trim: true, maxlength: 64 }) ipAddress?: string;
  @Prop({ trim: true, maxlength: 512 }) userAgent?: string;

  @Prop({ default: false }) rememberMe: boolean;
  @Prop({ type: Date, required: true }) lastUsedAt: Date;
  @Prop({ type: Date, required: true }) expiresAt: Date;

  @Prop({ type: Date, default: null }) revokedAt?: Date | null;
  @Prop({
    enum: ['logout', 'revoked', 'reuse', 'password_change', 'password_reset'],
  })
  revokeReason?: RevokeReason;

  createdAt?: Date; // do timestamps: true thêm vào, khai báo để có kiểu
}

export const DeviceSessionSchema = SchemaFactory.createForClass(DeviceSession);
DeviceSessionSchema.index({ userId: 1, expiresAt: -1 });
// Xoá 30 ngày sau khi hết hạn (giữ lịch sử). Tiến trình xoá chạy mỗi ~1 phút,
// nên truy vấn phiên đang sống luôn phải lọc expiresAt > now.
DeviceSessionSchema.index(
  { expiresAt: 1 },
  { expireAfterSeconds: 30 * 24 * 60 * 60 },
);
