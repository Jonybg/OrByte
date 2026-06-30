import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service';
import { CloudinaryService } from '../cloudinary/cloudinary.service';
import { CreateUserDto } from '../users/dto/create-user.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly cloudinaryService: CloudinaryService,
    private readonly jwtService: JwtService,
  ) {}

  async registrar(createUserDto: CreateUserDto, file: any) {
    if (!file) {
      throw new BadRequestException('La imagen de perfil es obligatoria');
    }

    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
    const salt = await bcrypt.genSalt(10);
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
    createUserDto.contrasena = await bcrypt.hash(createUserDto.contrasena, salt);

    const cloudinaryResponse = await this.cloudinaryService.subirImagen(file, 'red-social-perfiles');
    const imagenUrl = cloudinaryResponse.secure_url;

    const nuevoUsuario = await this.usersService.create(createUserDto, imagenUrl);

    const token = this.jwtService.sign({
      sub: nuevoUsuario._id.toString(),
      username: nuevoUsuario.username,
      perfil: nuevoUsuario.perfil,
    });

    return {
      token,
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      usuario: this.sanitizar(nuevoUsuario),
    };
  }

  async login(identifier: string, contrasena: string) {
    const usuario = await this.usersService.findByAuthIdentifier(identifier);
    if (!usuario) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    if (!usuario.activo) {
      throw new UnauthorizedException('Tu cuenta se encuentra deshabilitada');
    }

    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
    const valida = await bcrypt.compare(contrasena, usuario.contrasena);
    if (!valida) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    const token = this.jwtService.sign({
      sub: usuario._id.toString(),
      username: usuario.username,
      perfil: usuario.perfil,
    });

    return {
      token,
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      usuario: this.sanitizar(usuario),
    };
  }



  // eslint-disable-next-line @typescript-eslint/require-await
  async refreshToken(user: any) {
  const payload = { 
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
    sub: user.userId, 
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
    username: user.username, 
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
    perfil: user.perfil 
  };
  
  return {
    token: this.jwtService.sign(payload),
  };
}
































  

  async perfil(userId: string) {
    const usuario = await this.usersService.findById(userId);
    if (!usuario || !usuario.activo) {
      throw new UnauthorizedException('Usuario no encontrado o inactivo');
    }
    // eslint-disable-next-line @typescript-eslint/no-unsafe-return
    return this.sanitizar(usuario);
  }

  private sanitizar(u: any) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
    const obj = u.toObject ? u.toObject() : u;
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unused-vars
    const { contrasena, __v, ...resto } = obj;  
    // eslint-disable-next-line @typescript-eslint/no-unsafe-return
    return resto;
  }
}