import { Prop, Schema } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type UnitsDocument = HydratedDocument<Units>;

@Schema({ timestamps: true, collection: 'units' })
export class Units {
  @Prop({ type: Types.ObjectId, ref: 'StudySet', required: true })
  studySetId: Types.ObjectId;

  @Prop({ type: String, required: true })
  title: string;

  @Prop({ type: Number, required: true })
  position: number;

  @Prop({
    type: String,
    enum: ['draft', 'published'],
    default: 'draft',
  })
  status: 'draft' | 'published';
}
