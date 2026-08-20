import { ApiProperty } from "@nestjs/swagger";

export class GetUsuarioDto {

  @ApiProperty({
    title: 'Correo del usuario',
    description: 'Correo único del usuario',
    required: true,
    example: 'jorge@gmail.com',
    maxLength: 100,
  })
  correo: string;

  @ApiProperty({
    title: 'Nombre del usuario',
    description: 'Nombre del usuario',
    required: true,
    example: 'Jorge',
    maxLength: 100,
  })
  nombre: string;

}
