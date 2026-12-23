import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Schema as MongooseSchema, Types } from 'mongoose';

export type LessonDocument = HydratedDocument<Lesson>;

@Schema({ timestamps: true, collection: 'lessons' })
export class Lesson {
  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'Unit', required: true })
  unitId: Types.ObjectId;

  @Prop({ type: String, required: true, trim: true, maxlength: 150 })
  title: string;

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

export const LessonSchema = SchemaFactory.createForClass(Lesson);
LessonSchema.index({ unitId: 1, status: 1, position: 1 });
