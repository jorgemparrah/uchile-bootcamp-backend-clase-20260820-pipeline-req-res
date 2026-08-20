import { ApiProperty } from "@nestjs/swagger";

export class UpdatePassDto {

  @ApiProperty({
    title: 'Clave del usuario',
    description: 'Nueva clave del usuario',
    required: true,
    example: '5678',
    examples: [
      '5678',
      'abcd',
    ],
    minLength: 8,
    maxLength: 20,
  })
  clave: string;

}
