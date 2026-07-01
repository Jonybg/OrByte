import {Controller,Get,Post,Delete,Body,Param,UseGuards,UseInterceptors,UploadedFile,HttpCode,HttpStatus,BadRequestException,} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { AdminGuard } from '../auth/guards/admin.guard';
import { CloudinaryService } from '../cloudinary/cloudinary.service';
import { multerConfig } from 'src/cloudinary/multer.confi';

@Controller('users')
@UseGuards(JwtAuthGuard, AdminGuard)
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
    private readonly cloudinaryService: CloudinaryService,
  ) {}

  @Get()
  @HttpCode(HttpStatus.OK)
  async listar() {
    return this.usersService.findAll();
  }

  @Post()
  @UseInterceptors(FileInterceptor('imagenPerfil', multerConfig))
  @HttpCode(HttpStatus.CREATED)
  async crear(
    @Body() createUserDto: CreateUserDto,
    @UploadedFile() file: any,
  ) {
    if (!file) {
      throw new BadRequestException('La imagen de perfil es obligatoria');
    }

    const cloudinaryResponse = await this.cloudinaryService.subirImagen(file, 'red-social-perfiles');
    const imagenUrl = cloudinaryResponse.secure_url;

    return this.usersService.create(createUserDto, imagenUrl);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  async deshabilitar(@Param('id') id: string) {
    return this.usersService.deshabilitar(id);
  }

  @Post(':id/habilitar')
  @HttpCode(HttpStatus.OK)
  async habilitar(@Param('id') id: string) {
    return this.usersService.habilitar(id);
  }
}