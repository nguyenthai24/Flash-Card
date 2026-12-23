import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export const VOCABULARY_LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const;
export type VocabularyLevel = (typeof VOCABULARY_LEVELS)[number];
export type VocabularyCollectionDocument =
  HydratedDocument<VocabularyCollection>;

@Schema({ timestamps: true, collection: 'vocabulary_collections' })
export class VocabularyCollection {
  @Prop({ type: String, required: true, trim: true, maxlength: 150 })
  title: string;

  @Prop({
    type: String,
    required: true,
    trim: true,
    lowercase: true,
    maxlength: 160,
    match: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
  })
  slug: string;

  @Prop({ type: String, trim: true, maxlength: 1000 })
  description?: string;

  @Prop({ type: [{ type: String, enum: VOCABULARY_LEVELS }], default: [] })
  levels: VocabularyLevel[];

  @Prop({
    type: String,
    enum: ['draft', 'published'],
    default: 'draft',
    required: true,
  })
  status: 'draft' | 'published';
}

export const VocabularyCollectionSchema =
  SchemaFactory.createForClass(VocabularyCollection);

VocabularyCollectionSchema.index({ slug: 1 }, { unique: true });
