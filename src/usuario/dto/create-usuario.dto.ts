import { ApiProperty } from "@nestjs/swagger";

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
    maxLength: 100,
  })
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
  nombre: string;

  @ApiProperty({
    title: 'Clave del usuario',
    description: 'Clave del usuario',
    required: true,
    example: '1234',
    examples: [
      '1234',
      '5678',
    ],
    minLength: 8,
    maxLength: 20,
  })
  clave: string;

}
