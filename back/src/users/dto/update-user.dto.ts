import { IsEmail, IsString, MinLength, Matches, IsDateString, IsOptional, IsBoolean, IsIn } from 'class-validator';

export class UpdateUserDto {
  @IsOptional()
  @IsString()
  nombre?: string;

  @IsOptional()
  @IsString()
  apellido?: string;

  @IsOptional()
  @IsEmail({}, { message: 'El formato de correo no es válido' })
  correo?: string;

  @IsOptional()
  @IsString()
  username?: string;

  @IsOptional()
  @MinLength(8, { message: 'La contraseña debe tener al menos 8 caracteres' })
  @Matches(/((?=.*\d)|(?=.*\W+))(?![.\n])(?=.*[A-Z])(?=.*[a-z]).*$/, {
    message: 'La contraseña debe contener al menos una mayúscula y un número',
  })
  contrasena?: string;

  @IsOptional()
  @IsDateString({}, { message: 'Formato de fecha no válido (debe ser YYYY-MM-DD)' })
  fechaNacimiento?: string;

  @IsOptional()
  @IsString()
  descripcion?: string;

  @IsOptional()
  @IsIn(['usuario', 'administrador'], { message: 'El perfil debe ser usuario o administrador' })
  perfil?: string;

  @IsOptional()
  @IsBoolean()
  activo?: boolean;
}