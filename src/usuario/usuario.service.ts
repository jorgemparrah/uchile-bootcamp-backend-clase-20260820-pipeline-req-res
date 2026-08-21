import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { GetUsuarioDto } from './dto/get-usuario.dto';
import { UpdatePassDto } from './dto/update-pass.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import { Usuario } from './entities/usuario.entity';
import { CorreoOcupadoError } from './error/correo-ocupado.error';
import { UsuarioNoExisteError } from './error/usuario-no-existe.error';

@Injectable()
export class UsuarioService {

  lista : Usuario[] = [];

  constructor() {
    this.lista.push(new Usuario('jorge@gmail.com', 'Jorge', '1234', 30, true));
    this.lista.push(new Usuario('andres@gmail.com', 'Andres', 'abcd', 20, true));
    this.lista.push(new Usuario('elias@gmail.com', 'Elias', 'qwerty', 40, true));
    this.lista.push(new Usuario('camilo@gmail.com', 'Camilo', '1234', 24, true));
    this.lista.push(new Usuario('felipe@gmail.com', 'Felipe', '2222', 29, true));
    this.lista.push(new Usuario('felipe2@gmail.com', 'Felipe', '33333', 45, true));
  }

  create(createUsuarioDto: CreateUsuarioDto) {
    const usuario = new Usuario(createUsuarioDto.correo, createUsuarioDto.nombre, createUsuarioDto.clave, createUsuarioDto.edad, true);
    this.lista.push(usuario);
    const dto = new GetUsuarioDto();
    dto.correo = usuario.mail;
    dto.nombre = usuario.name;
    dto.edad = usuario.age;
    dto.activo = usuario.active;
    return dto;
  }

  findAll(nombre?: string, edad?: number) : GetUsuarioDto[] {
    if (nombre && edad) {
      return this.lista.filter(usuario => usuario.name.includes(nombre) && usuario.age === edad).map(usuario => {
        const dto = new GetUsuarioDto();
        dto.correo = usuario.mail;
        dto.nombre = usuario.name;
        dto.edad = usuario.age;
        dto.activo = usuario.active;
        return dto;
      });
    }
    if (nombre) {
      return this.lista.filter(usuario => usuario.name.includes(nombre)).map(usuario => {
        const dto = new GetUsuarioDto();
        dto.correo = usuario.mail;
        dto.nombre = usuario.name;
        dto.edad = usuario.age;
        dto.activo = usuario.active;
        return dto;
      });
    }
    if (edad) {
      return this.lista.filter(usuario => usuario.age === edad).map(usuario => {
        const dto = new GetUsuarioDto();
        dto.correo = usuario.mail;
        dto.nombre = usuario.name;
        dto.edad = usuario.age;
        dto.activo = usuario.active;
        return dto;
      });
    }
    return this.lista.map(usuario => {
      const dto = new GetUsuarioDto();
      dto.correo = usuario.mail;
      dto.nombre = usuario.name;
      dto.edad = usuario.age;
      dto.activo = usuario.active;
      return dto;
    });
  }

  findOne(correo: string) : GetUsuarioDto | null {
    const usuario = this.lista.find(usuario => usuario.mail === correo);
    if (!usuario) {
      return null;
    } 
    console.log(`Usuario encontrado: ${usuario!.mail}, ${usuario!.name}`);
    const dto = new GetUsuarioDto();
    dto.correo = usuario!.mail;
    dto.nombre = usuario!.name;
    dto.edad = usuario!.age;
    dto.activo = usuario!.active;
    return dto;
  }

  update(correo: string, updateUsuarioDto: UpdateUsuarioDto) {
    const usuario = this.lista.find(usuario => usuario.mail === correo);
    if (usuario) {
      if (updateUsuarioDto.correo && updateUsuarioDto.correo !== correo) {
        const usuarioExistente = this.lista.find(usuario => usuario.mail === updateUsuarioDto.correo);
        if (usuarioExistente) {
          throw new CorreoOcupadoError(updateUsuarioDto.correo);
        }
        usuario.mail = updateUsuarioDto.correo;
      }
      if (updateUsuarioDto.nombre) {
        usuario.name = updateUsuarioDto.nombre;
      }
      if (updateUsuarioDto.clave) {
        usuario.pass = updateUsuarioDto.clave;
      }
      if (updateUsuarioDto.edad) {
        usuario.age = updateUsuarioDto.edad;
      }
    }
    const dto = new GetUsuarioDto();
    dto.correo = usuario!.mail;
    dto.nombre = usuario!.name;
    dto.edad = usuario!.age;
    dto.activo = usuario!.active;
    return dto;
  }

  updatePass(correo: string, updatePassDto: UpdatePassDto) {
    const usuario = this.lista.find(usuario => usuario.mail === correo);
    // EL USUARIO SIEMPRE EXISTE PORQUE EL PIPE USUARIO-NO-EXISTE SE ENCARGA DE VALIDARLO
    usuario!.pass = updatePassDto.clave;
    const dto = new GetUsuarioDto();
    dto.correo = usuario!.mail;
    dto.nombre = usuario!.name;
    dto.edad = usuario!.age;
    dto.activo = usuario!.active;
    return dto;
  }

  remove(correo: string) : GetUsuarioDto {
    const index = this.lista.findIndex(usuario => usuario.mail === correo);
    const usuario = this.lista[index];
    this.lista.splice(index, 1);
    const dto = new GetUsuarioDto();
    dto.correo = usuario.mail;
    dto.nombre = usuario.name;
    dto.edad = usuario.age;
    dto.activo = usuario.active;
    return dto;
  }
}
