import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type UserDocument = User & Document;

@Schema({ timestamps: true }) 
export class User {
  @Prop({ required: true, trim: true })
  nombre!: string;

  @Prop({ required: true, trim: true })
  apellido!: string;

  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  correo!: string;

  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  username!: string;

  @Prop({ required: true })
  contrasena!: string;

  @Prop({ required: true })
  fechaNacimiento!: Date;

  @Prop({ required: false, default: '' })
  descripcion!: string;

  @Prop({ required: true }) 
  imagenPerfil!: string;

  @Prop({ required: true, enum: ['usuario', 'administrador'], default: 'usuario' })
  perfil!: string;

  @Prop({ required: true, default: true }) 
  activo!: boolean;
}

export const UserSchema = SchemaFactory.createForClass(User);