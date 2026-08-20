import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import { Usuario } from './entities/usuario.entity';
import { GetUsuarioDto } from './dto/get-usuario.dto';
import { UsuarioNoExisteError } from './error/usuario-no-existe.error';
import { CorreoOcupadoError } from './error/correo-ocupado.error';
import { UpdatePassDto } from './dto/update-pass.dto';
import { FormatoCorreoIncorrectoError } from './error/formato-correo-incorrecto.error';

@Injectable()
export class UsuarioService {

  lista : Usuario[] = [];

  constructor() {
    this.lista.push(new Usuario('jorge@gmail.com', 'Jorge', '1234'));
    this.lista.push(new Usuario('andres@gmail.com', 'Andres', 'abcd'));
    this.lista.push(new Usuario('elias@gmail.com', 'Elias', 'qwerty'));
    this.lista.push(new Usuario('camilo@gmail.com', 'Camilo', '1234'));
    this.lista.push(new Usuario('felipe@gmail.com', 'Felipe', '2222'));
    this.lista.push(new Usuario('felipe2@gmail.com', 'Felipe', '33333'));
  }

  create(createUsuarioDto: CreateUsuarioDto) {
    const usuarioExistente = this.findOne(createUsuarioDto.correo);
    if (usuarioExistente) {
      throw new CorreoOcupadoError(createUsuarioDto.correo);
    }
    const usuario = new Usuario(createUsuarioDto.correo, createUsuarioDto.nombre, createUsuarioDto.clave);
    this.lista.push(usuario);
    const dto = new GetUsuarioDto();
    dto.correo = usuario.mail;
    dto.nombre = usuario.name;
    return dto;
  }

  findAll(nombre?: string) {
    if (nombre) {
      return this.lista.filter(usuario => usuario.name.includes(nombre)).map(usuario => {
        const dto = new GetUsuarioDto();
        dto.correo = usuario.mail;
        dto.nombre = usuario.name;
        return dto;
      });
    }
    return this.lista.map(usuario => {
      const dto = new GetUsuarioDto();
      dto.correo = usuario.mail;
      dto.nombre = usuario.name;
      return dto;
    });
  }

  findOne(correo: string) {
    const usuario = this.lista.find(usuario => usuario.mail === correo);
    if (!usuario) {
      throw new UsuarioNoExisteError(correo);
    }
    console.log(`Usuario encontrado: ${usuario.mail}, ${usuario.name}`);
    return usuario;
  }

  update(correo: string, updateUsuarioDto: UpdateUsuarioDto) {
    const usuario = this.findOne(correo);
    if (usuario) {
      if (updateUsuarioDto.correo && updateUsuarioDto.correo !== correo) {
        const usuarioExistente = this.lista.find(usuario => usuario.mail === updateUsuarioDto.correo);
        if (usuarioExistente) {
          throw new CorreoOcupadoError(updateUsuarioDto.correo);
        }
        // formato de correo
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(updateUsuarioDto.correo)) {
          throw new FormatoCorreoIncorrectoError(updateUsuarioDto.correo);
        }
        usuario.mail = updateUsuarioDto.correo;
      }
      if (updateUsuarioDto.nombre) {
        usuario.name = updateUsuarioDto.nombre;
      }
      if (updateUsuarioDto.clave) {
        usuario.pass = updateUsuarioDto.clave;
      }
    }
    const dto = new GetUsuarioDto();
    dto.correo = usuario.mail;
    dto.nombre = usuario.name;
    return dto;
  }

  updatePass(correo: string, updatePassDto: UpdatePassDto) {
    const usuario = this.findOne(correo);
    if (usuario) {
      usuario.pass = updatePassDto.clave;
    }
    const dto = new GetUsuarioDto();
    dto.correo = usuario.mail;
    dto.nombre = usuario.name;
    return dto;
  }

  remove(correo: string) {
    const encontrado = this.findOne(correo);
    const index = this.lista.findIndex(usuario => usuario.mail === encontrado.mail);
    if (index !== -1) {
      const usuario = this.lista[index];
      this.lista.splice(index, 1);
      const dto = new GetUsuarioDto();
      dto.correo = usuario.mail;
      dto.nombre = usuario.name;
      return dto;
    }
    return null;
  }
}
