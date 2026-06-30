import { Controller, Body, Post, Put, Param, Req, UseGuards, Get, Query, HttpCode, HttpStatus } from '@nestjs/common';
import { ComentarioService } from './comentario.service';
import { CreateComentarioDto } from './dto/create-comentario.dto';
import { UpdateComentarioDto } from './dto/update-comentario.dto';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';

@Controller('publicaciones/:publicacionId/comentarios')
export class ComentarioController {
  constructor(private readonly service: ComentarioService) {}

  @Get()
  async findAll(
    @Param('publicacionId') publicacionId: string,
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
  ) {
    return await this.service.findAll(publicacionId, Number(page), Number(limit));
  }

  @UseGuards(JwtAuthGuard)
  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(
    @Param('publicacionId') publicacionId: string,
    @Body() dto: CreateComentarioDto,
    @Req() req: any,
  ) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
    const userId = req.user.userId;
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    return await this.service.create(publicacionId, userId, dto);
  }

  @UseGuards(JwtAuthGuard)
  @Put(':id')
  @HttpCode(HttpStatus.OK)
  async update(
    @Param('id') comentarioId: string,
    @Body() dto: UpdateComentarioDto,
    @Req() req: any,
  ) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
    const userId = req.user.userId;
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    return await this.service.update(comentarioId, userId, dto);
  }
}