import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type PublicationDocument = Publication & Document;

@Schema({ timestamps: true }) 
export class Publication {
  @Prop({ required: true, trim: true })
  titulo!: string;

  @Prop({ required: true, trim: true })
  descripcion!: string;

  @Prop({ required: false })
  imagenUrl?: string;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  autor!: Types.ObjectId;

  @Prop({ type: [{ type: Types.ObjectId, ref: 'User' }], default: [] })
  likes!: Types.ObjectId[];

  @Prop({ default: true })
  activo!: boolean;
}

export const PublicationSchema = SchemaFactory.createForClass(Publication);

PublicationSchema.index({ autor: 1 });
PublicationSchema.index({ activo: 1 });
PublicationSchema.index({ createdAt: -1 });