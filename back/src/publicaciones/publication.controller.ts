import {Controller,Body,Post,Delete,Param,Req,UploadedFile,UseInterceptors,UseGuards,Get,Query,HttpCode,HttpStatus,} from '@nestjs/common';
import { PublicationService } from './publication.service';
import { CreatePublicationDto } from './dto/create-publication.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { multerConfig } from 'src/cloudinary/multer.confi';
import { CloudinaryService } from 'src/cloudinary/cloudinary.service';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';

@Controller('publicaciones')
export class PublicationController {
  constructor(
    private readonly service: PublicationService,
    private readonly cloudinary: CloudinaryService,
  ) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  @UseInterceptors(FileInterceptor('file', multerConfig))
  async create(
    @Body() dto: CreatePublicationDto,
    @UploadedFile() file: Express.Multer.File,
    @Req() req: any,
  ) {
    let imagenUrl = '';

    if (file) {
      const cloudResponse = await this.cloudinary.subirImagen(
        file,
        'publicaciones',
      );
      imagenUrl = cloudResponse.secure_url;
    }

    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
    const autorId = req.user.userId;

    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    return await this.service.create(autorId, dto, imagenUrl);
  }

  @Get()
  async findAll(
    @Query('page') page = 1,
    @Query('limit') limit = 10,
    @Query('sortBy') sortBy = 'fecha', 
    @Query('userId') userId?: string,
  ) {
    return await this.service.findAll(
      Number(page),
      Number(limit),
      sortBy,
      userId,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  async remove(@Param('id') id: string, @Req() req: any) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
    const solicitanteId = req.user.userId;
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
    const perfilSolicitante = req.user.perfil;

    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    return await this.service.remove(id, solicitanteId, perfilSolicitante);
  }

  
  @UseGuards(JwtAuthGuard)
  @Post(':id/like')
  @HttpCode(HttpStatus.CREATED)
  async like(@Param('id') id: string, @Req() req: any) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
    const userId = req.user.userId;
    
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    return await this.service.likePublication(id, userId);
  }


  @UseGuards(JwtAuthGuard)
  @Delete(':id/like')
  @HttpCode(HttpStatus.OK)
  async unlike(@Param('id') id: string, @Req() req: any) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
    const userId = req.user.userId;
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    return await this.service.unlikePublication(id, userId);
  }
}