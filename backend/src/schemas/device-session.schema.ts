import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type DeviceSessionDocument = HydratedDocument<DeviceSession>;

@Schema({ timestamps: true, collection: 'device_sessions' })
export class DeviceSession {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true, index: true })
  userId: Types.ObjectId;

  @Prop({ required: true, unique: true })
  sessionId: string;

  @Prop({ required: true, select: false })
  tokenHash: string;

  @Prop({ trim: true })
  deviceName?: string;

  @Prop({ trim: true })
  browser?: string;

  @Prop({ trim: true })
  os?: string;

  @Prop({ trim: true })
  ipAddress?: string;

  @Prop({ trim: true })
  userAgent?: string;

  @Prop({ default: false })
  rememberMe: boolean;

  @Prop({ type: Date, required: true })
  lastUsedAt: Date;

  @Prop({ type: Date, required: true })
  expiresAt: Date;

  @Prop({ type: Date, default: null })
  revokedAt?: Date | null;
}

export const DeviceSessionSchema = SchemaFactory.createForClass(DeviceSession);

DeviceSessionSchema.index({ userId: 1, expiresAt: -1 });
DeviceSessionSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });
