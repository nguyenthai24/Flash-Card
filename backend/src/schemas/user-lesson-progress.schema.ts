import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Schema as MongooseSchema, Types } from 'mongoose';

export type UserLessonProgressDocument = HydratedDocument<UserLessonProgress>;

@Schema({ timestamps: true, collection: 'user_lesson_progress' })
export class UserLessonProgress {
  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'User', required: true })
  userId: Types.ObjectId;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'Lesson', required: true })
  lessonId: Types.ObjectId;

  @Prop({
    type: String,
    enum: ['basic', 'intermediate', 'advanced'],
    required: true,
  })
  difficulty: 'basic' | 'intermediate' | 'advanced';

  @Prop({
    type: String,
    enum: ['in_progress', 'completed'],
    required: true,
    default: 'in_progress',
  })
  status: 'in_progress' | 'completed';

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'Sentence' })
  lastSentenceId?: Types.ObjectId;

  @Prop({ type: Date })
  lastStudiedAt?: Date;
}

export const UserLessonProgressSchema =
  SchemaFactory.createForClass(UserLessonProgress);
UserLessonProgressSchema.index(
  { userId: 1, lessonId: 1, difficulty: 1 },
  { unique: true },
);
UserLessonProgressSchema.index({ userId: 1, lastStudiedAt: -1 });
