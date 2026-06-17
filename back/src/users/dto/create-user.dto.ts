// back/src/users/dto/create-user.dto.ts
import { IsEmail, IsNotEmpty, IsString, MinLength, Matches, IsDateString, IsOptional } from 'class-validator';

export class CreateUserDto {
  @IsNotEmpty({ message: 'El nombre es requerido' })
  @IsString()
  nombre!: string;

  @IsNotEmpty({ message: 'El apellido es requerido' })
  @IsString()
  apellido!: string;

  @IsNotEmpty({ message: 'El correo es requerido' })
  @IsEmail({}, { message: 'El formato de correo no es válido' })
  correo!: string;

  @IsNotEmpty({ message: 'El nombre de usuario es requerido' })
  @IsString()
  username!: string;

  @IsNotEmpty({ message: 'La contraseña es requerida' })
  @MinLength(8, { message: 'La contraseña debe tener al menos 8 caracteres' })
  @Matches(/((?=.*\d)|(?=.*\W+))(?![.\n])(?=.*[A-Z])(?=.*[a-z]).*$/, {
    message: 'La contraseña debe contener al menos una mayúscula y un número',
  })
  contrasena!: string;

  @IsNotEmpty({ message: 'La fecha de nacimiento es requerida' })
  @IsDateString({}, { message: 'Formato de fecha no válido (debe ser YYYY-MM-DD)' })
  fechaNacimiento!: string;

  @IsOptional()
  @IsString()
  descripcion?: string; 
  


  @IsOptional()
  @IsString()
  perfil?: string;
}