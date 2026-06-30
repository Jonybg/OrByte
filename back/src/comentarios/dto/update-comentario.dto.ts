import { IsString, IsNotEmpty, MinLength, MaxLength } from 'class-validator';

export class UpdateComentarioDto {
  @IsString({ message: 'El mensaje debe ser texto' })
  @IsNotEmpty({ message: 'El mensaje no puede estar vacío' })
  @MinLength(1, { message: 'El mensaje debe tener al menos 1 caracter' })
  @MaxLength(500, { message: 'El mensaje no puede exceder los 500 caracteres' })
  readonly mensaje!: string;
}