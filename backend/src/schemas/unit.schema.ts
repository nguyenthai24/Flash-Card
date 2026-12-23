import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Schema as MongooseSchema, Types } from 'mongoose';

export type UnitDocument = HydratedDocument<Unit>;

@Schema({ timestamps: true, collection: 'units' })
export class Unit {
  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'Course', required: true })
  courseId: Types.ObjectId;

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

export const UnitSchema = SchemaFactory.createForClass(Unit);
UnitSchema.index({ courseId: 1, status: 1, position: 1 });
