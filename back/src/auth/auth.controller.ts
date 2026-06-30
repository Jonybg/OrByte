import { Controller, Post, Body, Get, UseInterceptors, UploadedFile, HttpCode, HttpStatus, Req, UseGuards } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { AuthService } from './auth.service';
import { CreateUserDto } from '../users/dto/create-user.dto';
import { multerConfig } from 'src/cloudinary/multer.confi';
import { JwtAuthGuard } from './guards/jwt-auth.guard';


@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  @UseInterceptors(FileInterceptor('imagenPerfil', multerConfig))
  @HttpCode(HttpStatus.CREATED) 
  async registrar(
    @Body() createUserDto: CreateUserDto,
    @UploadedFile() file: any, 
  ) {
    return this.authService.registrar(createUserDto, file);
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  async login(
    @Body('identifier') identifier: string, 
    @Body('contrasena') contrasena: string,
  ) {
    return this.authService.login(identifier, contrasena);
  }

  @UseGuards(JwtAuthGuard)
  @Post('refresh')
  refresh(@Req() req: any) {
  // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
    return this.authService.refreshToken(req.user);
  } 
































  
  @UseGuards(JwtAuthGuard)
  @Get('perfil')
  @HttpCode(HttpStatus.OK)
  async obtenerPerfil(@Req() req: any) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-return, @typescript-eslint/no-unsafe-argument, @typescript-eslint/no-unsafe-member-access
    return this.authService.perfil(req.user.userId);
  }
}