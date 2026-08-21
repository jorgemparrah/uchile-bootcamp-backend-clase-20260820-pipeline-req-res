import { ArgumentMetadata, BadRequestException, Injectable, PipeTransform } from '@nestjs/common';

@Injectable()
export class CorreoPipe implements PipeTransform {

  transform(value: string, metadata: ArgumentMetadata) {
    // Validar que el correo tenga un formato válido
    const correoRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!correoRegex.test(value)) {
      // throw new FormatoCorreoIncorrectoError(value);
      throw new BadRequestException('El correo no tiene un formato válido');
    }
    return value;
  }

}
