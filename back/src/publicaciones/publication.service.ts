import {Injectable,NotFoundException,ForbiddenException,ConflictException,} from '@nestjs/common';
import { PublicationRepository } from './publication.repository';
import { CreatePublicationDto } from './dto/create-publication.dto';
import { PublicationDocument } from './publication.schema';

@Injectable()
export class PublicationService {
  constructor(private readonly repo: PublicationRepository) {}

  async create(
    autorId: string,
    dto: CreatePublicationDto,
    imagenUrl: string,
  ): Promise<PublicationDocument> {
    const nuevaPublicacion = await this.repo.create({
      ...dto,
      autor: autorId,
      imagenUrl: imagenUrl,
    });

    return nuevaPublicacion;
  }

  async findAll(
    page: number,
    limit: number,
    sortBy: string,
    userId?: string,
  ) {
    const offset = (page - 1) * limit;

    const ordenValido: 'fecha' | 'likes' =
      sortBy === 'likes' ? 'likes' : 'fecha';

    const { data, total } = await this.repo.findAll(
      limit,
      offset,
      ordenValido,
      userId,
    );

    return {
      data,
      meta: {
        total,
        page,
        limit,
        totalPaginas: Math.ceil(total / limit),
      },
    };
  }


  async remove(
    publicationId: string,
    solicitanteId: string,
    perfilSolicitante: string,
  ) {
    const publicacion = await this.repo.findById(publicationId);

    if (!publicacion || !publicacion.activo) {
      throw new NotFoundException('Publicación no encontrada');
    }

    const esAutor = publicacion.autor.toString() === solicitanteId;
    const esAdmin = perfilSolicitante === 'administrador';

    if (!esAutor && !esAdmin) {
      throw new ForbiddenException(
        'No tenés permiso para eliminar esta publicación',
      );
    }

    await this.repo.softDelete(publicationId);

    return { mensaje: 'Publicación eliminada correctamente' };
  }


  async likePublication(publicationId: string, userId: string) {
    const publicacion = await this.repo.findById(publicationId);

    if (!publicacion || !publicacion.activo) {
      throw new NotFoundException('Publicación no encontrada');
    }

    const yaDioLike = await this.repo.hasLiked(publicationId, userId);
    if (yaDioLike) {
      throw new ConflictException('Ya le diste me gusta a esta publicación');
    }

    await this.repo.addLike(publicationId, userId);

    return { mensaje: 'Me gusta agregado correctamente' };
  }

  async unlikePublication(publicationId: string, userId: string) {
    const publicacion = await this.repo.findById(publicationId);

    if (!publicacion || !publicacion.activo) {
      throw new NotFoundException('Publicación no encontrada');
    }

    const yaDioLike = await this.repo.hasLiked(publicationId, userId);
    if (!yaDioLike) {
      throw new ForbiddenException(
        'No podés quitar un me gusta que no diste',
      );
    }

    await this.repo.removeLike(publicationId, userId);

    return { mensaje: 'Me gusta eliminado correctamente' };
  }
}