import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Publication, PublicationDocument } from './publication.schema';

@Injectable()
export class PublicationRepository {
  constructor(
    @InjectModel(Publication.name) private model: Model<PublicationDocument>,
  ) {}

  async create(data: any): Promise<PublicationDocument> {
    const createdPublication = new this.model(data);
    return await createdPublication.save();
  }

  async findById(id: string): Promise<PublicationDocument | null> {
    return this.model.findById(id).exec();
  }


  async findAll(
    limit: number,
    offset: number,
    sortBy: 'fecha' | 'likes',
    autorId?: string,
  ) {
    
    const match: Record<string, any> = { activo: true };
    if (autorId) {
      match.autor = new Types.ObjectId(autorId);
    }

    const sortStage =
      sortBy === 'likes'
        ? { cantidadLikes: -1 as -1, createdAt: -1 as -1 }
        : { createdAt: -1 as -1 };

    const pipeline: any[] = [
      { $match: match },
      { $addFields: { cantidadLikes: { $size: '$likes' } } },
      { $sort: sortStage },
      { $skip: offset },
      { $limit: limit },
      {
  $lookup: {
    from: 'users',
    let: { autor_id: { $toObjectId: '$autor' } }, 
    pipeline: [
      { $match: { $expr: { $eq: ['$_id', '$$autor_id'] } } }
    ],
    as: 'autor',
  },
},
      { $unwind: { path: '$autor', preserveNullAndEmptyArrays: true } },
      {
  $project: {
    titulo: 1,
    descripcion: 1,
    imagenUrl: 1,
    activo: 1,
    createdAt: 1,
    updatedAt: 1,
    cantidadLikes: 1,
    likes: 1,
    autor: {
      _id: 1,
      username: 1,
      imagenPerfil: 1
    }
  },
},
    ];

    const [data, total] = await Promise.all([
      this.model.aggregate(pipeline),
      this.model.countDocuments(match),
    ]);

    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
    console.log('likes pub[0]:', data[0]?.likes);
    return { data, total };
  }

  async softDelete(id: string): Promise<PublicationDocument | null> {
    return this.model
      .findByIdAndUpdate(
        id,
        { activo: false },
        { returnDocument: 'after' },  
      )
      .exec();
  }


  async addLike(
    publicationId: string,
    userId: string,
  ): Promise<PublicationDocument | null> {
    return this.model
      .findByIdAndUpdate(
        publicationId,
        { $addToSet: { likes: new Types.ObjectId(userId) } },
        { returnDocument: 'after' },  
      )
      .exec();
  }


 async removeLike(
    publicationId: string,
    userId: string,
  ): Promise<PublicationDocument | null> {
    return this.model
      .findByIdAndUpdate(
        publicationId,
        { $pull: { likes: new Types.ObjectId(userId) } },
        { returnDocument: 'after' },  
      )
      .exec();
  }


 async hasLiked(publicationId: string, userId: string): Promise<boolean> {
    const found = await this.model.findOne({
      _id: new Types.ObjectId(publicationId),
      likes: new Types.ObjectId(userId),
    });
    return !!found;
  }
}