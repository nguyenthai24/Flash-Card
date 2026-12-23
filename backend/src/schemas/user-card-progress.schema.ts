import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type UserCardProgressDocument = HydratedDocument<UserCardProgress>;

@Schema({ timestamps: true, collection: 'user_card_progress' })
export class UserCardProgress {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  userId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Card', required: true })
  cardId: Types.ObjectId;

  @Prop({
    type: String,
    enum: ['learning', 'known', 'mastered'],
    default: 'learning',
    required: true,
  })
  status: 'learning' | 'known' | 'mastered';

  @Prop({ type: Date })
  lastReviewedAt?: Date;

  @Prop({ type: Date })
  nextReviewAt?: Date;

  @Prop({
    type: Number,
    default: 0,
    required: true,
    min: 0,
    validate: Number.isInteger,
  })
  reviewCount: number;
}

export const UserCardProgressSchema =
  SchemaFactory.createForClass(UserCardProgress);
UserCardProgressSchema.index({ userId: 1, cardId: 1 }, { unique: true });
UserCardProgressSchema.index({ userId: 1, nextReviewAt: 1 });
