import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Schema as MongooseSchema, Types } from 'mongoose';

export type SentenceDocument = HydratedDocument<Sentence>;

@Schema({ timestamps: true, collection: 'sentences' })
export class Sentence {
  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'Lesson', required: true })
  lessonId: Types.ObjectId;

  @Prop({ type: String, required: true, trim: true, maxlength: 2000 })
  textEn: string;

  @Prop({ type: String, required: true, trim: true, maxlength: 2000 })
  translationVi: string;

  @Prop({ type: String, trim: true, maxlength: 2048 })
  audioUrl?: string;

  @Prop({ type: [String], default: undefined })
  chunksEn?: string[];

  @Prop({ type: Number, required: true, min: 0, validate: Number.isInteger })
  position: number;
}

export const SentenceSchema = SchemaFactory.createForClass(Sentence);
SentenceSchema.index({ lessonId: 1, position: 1 });
