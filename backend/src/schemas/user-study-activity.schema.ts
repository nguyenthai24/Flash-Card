import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type UserStudyActivityDocument = HydratedDocument<UserStudyActivity>;

@Schema({ timestamps: true, collection: 'user_study_activities' })
export class UserStudyActivity {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  userId: Types.ObjectId;

  @Prop({
    type: String,
    required: true,
    match: /^\d{4}-\d{2}-\d{2}$/,
    validate: {
      validator: (value: string) => {
        const date = new Date(`${value}T00:00:00.000Z`);
        return (
          !Number.isNaN(date.getTime()) &&
          date.toISOString().slice(0, 10) === value
        );
      },
      message: 'localDate must be a valid calendar date',
    },
  })
  localDate: string;

  @Prop({
    type: Number,
    default: 0,
    required: true,
    min: 0,
    validate: Number.isInteger,
  })
  studiedSeconds: number;

  @Prop({
    type: Number,
    default: 0,
    required: true,
    min: 0,
    validate: Number.isInteger,
  })
  wordsLearned: number;

  @Prop({
    type: Number,
    default: 0,
    required: true,
    min: 0,
    validate: Number.isInteger,
  })
  wordsReviewed: number;

  @Prop({ type: Date })
  checkedInAt?: Date;
}

export const UserStudyActivitySchema =
  SchemaFactory.createForClass(UserStudyActivity);
UserStudyActivitySchema.index({ userId: 1, localDate: 1 }, { unique: true });
