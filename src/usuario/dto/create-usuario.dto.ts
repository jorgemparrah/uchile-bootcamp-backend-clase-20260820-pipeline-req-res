import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsInt, IsNotEmpty, IsString, Max, MaxLength, Min, MinLength } from "class-validator";

export class CreateUsuarioDto {

  @ApiProperty({
    title: 'Correo del usuario',
    description: 'Correo único del usuario',
    required: true,
    example: 'jorge@gmail.com',
    examples: [
      'jorge@gmail.com',
      'felipe@gmail.com',
    ],
    minLength: 5,
    maxLength: 100,
  })
  @IsString({ message: 'El correo debe ser una cadena de texto' })
  @IsEmail({}, { message: 'El correo debe tener un formato válido' })
  @MinLength(5, { message: 'El correo debe tener al menos 5 caracteres' })
  @MaxLength(100, { message: 'El correo no debe exceder los 100 caracteres' })
  correo: string;

  @ApiProperty({
    title: 'Nombre del usuario',
    description: 'Nombre del usuario',
    required: true,
    example: 'Jorge',
    examples: [
      'Jorge',
      'Felipe',
    ],
    maxLength: 100,
  })
  @IsString({ message: 'El nombre debe ser una cadena de texto' })
  @IsNotEmpty({ message: 'El nombre no debe estar vacío' })
  @MaxLength(100, { message: 'El nombre no debe exceder los 100 caracteres' })
  nombre: string;

  @ApiProperty({
    title: 'Clave del usuario',
    description: 'Clave del usuario',
    required: true,
    example: '12345678',
    examples: [
      '12345678',
      '56789012',
    ],
    minLength: 8,
    maxLength: 20,
  })
  @IsString({ message: 'La clave debe ser una cadena de texto' })
  @IsNotEmpty({ message: 'La clave no debe estar vacía' })
  @MinLength(8, { message: 'La clave debe tener al menos 8 caracteres' })
  @MaxLength(20, { message: 'La clave no debe exceder los 20 caracteres' })
  clave: string;

  @ApiProperty({
    title: 'Edad del usuario',
    description: 'Edad del usuario',
    required: true,
    example: 30,
    minimum: 18,
    maximum: 120,
  })
  @IsInt({ message: 'La edad debe ser un número entero' })
  @IsNotEmpty({ message: 'La edad no debe estar vacía' })
  @Min(18, { message: 'La edad debe ser al menos 18' })
  @Max(120, { message: 'La edad no debe exceder los 120' })
  edad: number;

}
