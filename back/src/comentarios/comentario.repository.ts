import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Comentario, ComentarioDocument } from './comentario.schema';

@Injectable()
export class ComentarioRepository {
  constructor(
    @InjectModel(Comentario.name) private model: Model<ComentarioDocument>,
  ) {}

 async create(data: { publicacionId: string; usuarioId: string; mensaje: string }): Promise<ComentarioDocument> {
  const comentario = new this.model({
    ...data,
    publicacionId: new Types.ObjectId(data.publicacionId),
    usuarioId: new Types.ObjectId(data.usuarioId),
  });
  return await comentario.save();
}

  async findByPublication(publicacionId: string, limit: number, skip: number) {
    const data = await this.model
      .find({ publicacionId: new Types.ObjectId(publicacionId) })
      .sort({ fecha: -1 })
      .skip(skip)
      .limit(limit)
      .populate('usuarioId', 'username imagenPerfil') 
      .exec();
    
    const total = await this.model.countDocuments({ publicacionId: new Types.ObjectId(publicacionId) });
    return { data, total };
  }

  async findById(id: string): Promise<ComentarioDocument | null> {
    return await this.model.findById(id).exec();
  }

  async update(id: string, mensaje: string): Promise<ComentarioDocument | null> {
    return await this.model.findByIdAndUpdate(
      id,
      { mensaje, modificado: true }, 
      { new: true }
    ).exec();
  }
}