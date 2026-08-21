import { ArgumentMetadata, BadRequestException, Injectable, PipeTransform } from '@nestjs/common';
import { UsuarioService } from '../usuario.service';
import { GetUsuarioDto } from '../dto/get-usuario.dto';

@Injectable()
export class UsuarioNoExistePipe implements PipeTransform {

  constructor(private readonly usuarioService: UsuarioService) {}

  transform(correo: any, metadata: ArgumentMetadata) : GetUsuarioDto {
    const resultado = this.usuarioService.findOne(correo);
    if (!resultado) {
      // throw new UsuarioNoExisteError(correo);
      throw new BadRequestException(`El usuario con correo ${correo} no existe`);
    }
    return resultado;
  }
}
