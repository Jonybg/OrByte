import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type ComentarioDocument = Comentario & Document;

@Schema({ timestamps: { createdAt: 'fecha', updatedAt: false } })
export class Comentario {
  @Prop({ type: Types.ObjectId, ref: 'Publication', required: true })
  publicacionId!: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  usuarioId!: Types.ObjectId;

  @Prop({ required: true, trim: true })
  mensaje!: string;

  @Prop({ default: false })
  modificado!: boolean;

  fecha!: Date;
}

export const ComentarioSchema = SchemaFactory.createForClass(Comentario);

ComentarioSchema.index({ publicacionId: 1, fecha: -1 });