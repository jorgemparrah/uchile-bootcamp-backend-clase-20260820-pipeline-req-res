import { ArgumentMetadata, BadRequestException, Injectable, PipeTransform } from '@nestjs/common';
import { GetUsuarioDto } from '../dto/get-usuario.dto';
import { UsuarioService } from '../usuario.service';

@Injectable()
export class CorreoOcupadoPipe implements PipeTransform {

  constructor(private readonly usuarioService: UsuarioService) {}

  transform(correo: any, metadata: ArgumentMetadata) : GetUsuarioDto {
    const resultado = this.usuarioService.findOne(correo);
    if (resultado) {
      // throw new CorreoOcupadoError(correo);
      throw new BadRequestException(`El usuario con correo ${correo} ya existe`);
    }
    return correo;
  }
}
