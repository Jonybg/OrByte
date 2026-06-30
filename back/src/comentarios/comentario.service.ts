import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { ComentarioRepository } from './comentario.repository';
import { CreateComentarioDto } from './dto/create-comentario.dto';
import { UpdateComentarioDto } from './dto/update-comentario.dto';

@Injectable()
export class ComentarioService {
  constructor(private readonly repo: ComentarioRepository) {}

  async create(publicacionId: string, usuarioId: string, dto: CreateComentarioDto) {
    return await this.repo.create({ 
      publicacionId, 
      usuarioId, 
      mensaje: dto.mensaje 
    });
  }

  async findAll(publicacionId: string, page: number, limit: number) {
    const skip = (page - 1) * limit;
    const { data, total } = await this.repo.findByPublication(publicacionId, limit, skip);
    
    return {
      data,
      meta: { total, page, limit, totalPaginas: Math.ceil(total / limit) }
    };
  }

  async update(comentarioId: string, userId: string, dto: UpdateComentarioDto) {
    const comentario = await this.repo.findById(comentarioId);
    
    if (!comentario) throw new NotFoundException('Comentario no encontrado');
    
    if (comentario.usuarioId.toString() !== userId) {
      throw new ForbiddenException('No tenés permiso para editar este comentario');
    }

    return await this.repo.update(comentarioId, dto.mensaje);
  }
}