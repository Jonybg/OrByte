import { BadRequestException, Injectable } from '@nestjs/common';
import { UsersRepository } from './users.repository';
import { CreateUserDto } from './dto/create-user.dto';
import { UserDocument } from './schemas/user.schema';

@Injectable()
export class UsersService {
    constructor(private readonly usersRepository: UsersRepository) {}

  async create(createUserDto: CreateUserDto, imagenUrl: string): Promise<UserDocument> {
    const existingEmail = await this.usersRepository.findByEmail(createUserDto.correo);
    if (existingEmail) {
      throw new BadRequestException('El correo ya se encuentra registrado');
    }

    const existingUsername = await this.usersRepository.findByUsername(createUserDto.username);
    if (existingUsername) {
      throw new BadRequestException('El nombre de usuario ya está en uso');
    }

    return this.usersRepository.create(createUserDto, imagenUrl);
  }

  async findByAuthIdentifier(identifier: string): Promise<UserDocument | null> {
    return this.usersRepository.findByEmailOrUsername(identifier);
  }

  async findById(id: string): Promise<UserDocument | null> {
  return this.usersRepository.findById(id);
}

async findAll() {
  return this.usersRepository.findAll();
}

async deshabilitar(id: string): Promise<UserDocument> {
  const usuario = await this.usersRepository.findById(id);
  if (!usuario) {
    throw new BadRequestException('Usuario no encontrado');
  }
  const actualizado = await this.usersRepository.setActivo(id, false);
  return actualizado!;
}

async habilitar(id: string): Promise<UserDocument> {
  const usuario = await this.usersRepository.findById(id);
  if (!usuario) {
    throw new BadRequestException('Usuario no encontrado');
  }
  const actualizado = await this.usersRepository.setActivo(id, true);
  return actualizado!;
}


}
