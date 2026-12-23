import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
import {
  VOCABULARY_LEVELS,
  VocabularyLevel,
} from './vocabulary-collection.schema';

export type CourseDocument = HydratedDocument<Course>;

@Schema({ timestamps: true, collection: 'courses' })
export class Course {
  @Prop({ type: String, required: true, trim: true, maxlength: 150 })
  title: string;

  @Prop({ type: String, required: true, enum: VOCABULARY_LEVELS })
  level: VocabularyLevel;

  @Prop({ type: String, trim: true, maxlength: 1000 })
  description?: string;

  @Prop({ type: Number, required: true, min: 0, validate: Number.isInteger })
  position: number;

  @Prop({
    type: String,
    required: true,
    enum: ['draft', 'published'],
    default: 'draft',
  })
  status: 'draft' | 'published';
}

export const CourseSchema = SchemaFactory.createForClass(Course);
CourseSchema.index({ status: 1, position: 1 });
