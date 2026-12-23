import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type UserLearningSettingsDocument =
  HydratedDocument<UserLearningSettings>;

@Schema({ timestamps: true, collection: 'user_learning_settings' })
export class UserLearningSettings {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  userId: Types.ObjectId;

  @Prop({ type: Number, required: true, min: 1, validate: Number.isInteger })
  dailyGoalMinutes: number;

  @Prop({
    type: String,
    required: true,
    trim: true,
    validate: {
      validator: (timezone: string) => {
        try {
          new Intl.DateTimeFormat('en', { timeZone: timezone });
          return true;
        } catch (error: unknown) {
          if (error instanceof RangeError) return false;
          throw error;
        }
      },
      message: 'timezone must be a valid IANA time zone',
    },
  })
  timezone: string;
}

export const UserLearningSettingsSchema =
  SchemaFactory.createForClass(UserLearningSettings);
UserLearningSettingsSchema.index({ userId: 1 }, { unique: true });
