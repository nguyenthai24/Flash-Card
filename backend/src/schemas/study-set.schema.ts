import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import {
  VOCABULARY_LEVELS,
  VocabularyLevel,
} from './vocabulary-collection.schema';

export type StudySetDocument = HydratedDocument<StudySet>;

@Schema({ timestamps: true, collection: 'study_sets' })
export class StudySet {
  @Prop({ type: Types.ObjectId, ref: 'VocabularyCollection' })
  collectionId?: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  ownerId: Types.ObjectId;

  @Prop({ type: String, required: true, trim: true, maxlength: 150 })
  title: string;

  @Prop({ type: String, trim: true, maxlength: 1000 })
  description?: string;

  @Prop({ type: String, enum: VOCABULARY_LEVELS })
  level?: VocabularyLevel;

  @Prop({
    type: Number,
    required: true,
    default: 0,
    min: 0,
    validate: Number.isInteger,
  })
  position: number;

  @Prop({
    type: String,
    enum: ['private', 'public'],
    default: 'private',
    required: true,
  })
  visibility: 'private' | 'public';
}

export const StudySetSchema = SchemaFactory.createForClass(StudySet);
StudySetSchema.index({ ownerId: 1, createdAt: -1 });
StudySetSchema.index({ collectionId: 1, level: 1, position: 1 });
