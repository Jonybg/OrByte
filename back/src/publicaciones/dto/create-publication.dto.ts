import { IsString, IsNotEmpty, IsOptional, IsUrl, MinLength, MaxLength } from 'class-validator';

export class CreatePublicationDto {
  
  @IsString({ message: 'El título debe ser una cadena de texto' })
  @IsNotEmpty({ message: 'El título es obligatorio' })
  @MinLength(3, { message: 'El título debe tener al menos 3 caracteres' })
  @MaxLength(100, { message: 'El título no puede exceder los 100 caracteres' })
  readonly titulo!: string;

  @IsString({ message: 'La descripción debe ser una cadena de texto' })
  @IsNotEmpty({ message: 'La descripción es obligatoria' })
  @MinLength(10, { message: 'La descripción debe tener al menos 10 caracteres' })
  @MaxLength(1000, { message: 'La descripción no puede exceder los 1000 caracteres' })
  readonly descripcion!: string;

  @IsOptional()
  @IsUrl({}, { message: 'Debe ser una URL de imagen válida' })
  readonly imagenUrl?: string;
}