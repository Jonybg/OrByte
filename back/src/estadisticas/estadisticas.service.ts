import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Publication, PublicationDocument } from '../publicaciones/publication.schema';
import { Comentario, ComentarioDocument } from '../comentarios/comentario.schema';

@Injectable()
export class EstadisticasService {
  constructor(
    @InjectModel(Publication.name) private publicationModel: Model<PublicationDocument>,
    @InjectModel(Comentario.name) private comentarioModel: Model<ComentarioDocument>,
  ) {}

async publicacionesPorUsuario(desde: string, hasta: string) {

  const fechaHasta = new Date(hasta);

  fechaHasta.setHours(23,59,59,999);

  return this.publicationModel.aggregate([
  {
    $match: {
      createdAt: {
        $gte: new Date(desde),
        $lte: new Date(hasta),
      },
      activo: true,
    },
  },
  {
    $group: {
      _id: '$autor',
      cantidad: { $sum: 1 },
    },
  },
  {
    $addFields: {
      autorObj: { $toObjectId: '$_id' }
    }
  },
  {
    $lookup: {
      from: 'users',
      localField: 'autorObj',
      foreignField: '_id',
      as: 'usuario',
    },
  },
  { $unwind: '$usuario' },
  {
    $project: {
      _id: 0,
      username: '$usuario.username',
      cantidad: 1,
    },
  },
  { $sort: { cantidad: -1 } },
]);

}

  async comentariosPorLapso(desde: string, hasta: string) {
    return this.comentarioModel.aggregate([
      {
        $match: {
          fecha: { $gte: new Date(desde), $lte: new Date(hasta) },
        },
      },
      {
        $group: {
          _id: {
            $dateToString: { format: '%Y-%m-%d', date: '$fecha' },
          },
          cantidad: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
      {
        $project: {
          _id: 0,
          fecha: '$_id',
          cantidad: 1,
        },
      },
    ]);
  }

  async comentariosPorPublicacion(desde: string, hasta: string) {
    return this.comentarioModel.aggregate([
      {
        $match: {
          fecha: { $gte: new Date(desde), $lte: new Date(hasta) },
        },
      },
      {
        $group: {
          _id: '$publicacionId',
          cantidad: { $sum: 1 },
        },
      },
      {
        $lookup: {
          from: 'publications',
          localField: '_id',
          foreignField: '_id',
          as: 'publicacion',
        },
      },
      { $unwind: '$publicacion' },
      {
        $project: {
          _id: 0,
          titulo: '$publicacion.titulo',
          cantidad: 1,
        },
      },
      { $sort: { cantidad: -1 } },
      { $limit: 10 },
    ]);
  }
}