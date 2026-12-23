import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type CardDocument = HydratedDocument<Card>;

@Schema({ timestamps: true, collection: 'cards' })
export class Card {
  @Prop({ type: Types.ObjectId, ref: 'StudySet', required: true })
  studySetId: Types.ObjectId;

  @Prop({ type: String, required: true, trim: true, maxlength: 500 })
  word: string;

  @Prop({ type: String, required: true, trim: true, maxlength: 1000 })
  meaning: string;

  @Prop({ type: String, trim: true, maxlength: 200 })
  pronunciation?: string;

  @Prop({ type: String, trim: true, maxlength: 100 })
  partOfSpeech?: string;

  @Prop({ type: String, trim: true, maxlength: 2000 })
  definitionVi?: string;

  @Prop({ type: String, trim: true, maxlength: 2000 })
  definitionEn?: string;

  @Prop({ type: String, trim: true, maxlength: 2000 })
  example?: string;

  @Prop({ type: String, trim: true, maxlength: 2000 })
  exampleTranslation?: string;

  @Prop({ type: String, trim: true, maxlength: 2048 })
  audioUrl?: string;

  @Prop({ type: Number, required: true, min: 0, validate: Number.isInteger })
  position: number;
}

export const CardSchema = SchemaFactory.createForClass(Card);
CardSchema.index({ studySetId: 1, position: 1 });
