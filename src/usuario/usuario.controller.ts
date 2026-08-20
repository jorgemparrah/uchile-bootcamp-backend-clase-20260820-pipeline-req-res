import { Controller, Get, Post, Body, Patch, Param, Delete, ConflictException, Query, Headers, UnauthorizedException, NotFoundException, Put, BadRequestException, InternalServerErrorException } from '@nestjs/common';
import { UsuarioService } from './usuario.service';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import { ApiBody, ApiHeader, ApiNotFoundResponse, ApiOkResponse, ApiOperation, ApiParam, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import { GetUsuarioDto } from './dto/get-usuario.dto';
import { UpdatePassDto } from './dto/update-pass.dto';
import { CorreoOcupadoError } from './error/correo-ocupado.error';
import { UsuarioNoExisteError } from './error/usuario-no-existe.error';


@Controller('usuario')
export class UsuarioController {
  constructor(private readonly usuarioService: UsuarioService) {}

  @ApiTags('Operaciones de Escritura')
  @ApiOperation({
    summary: 'Crear usuarios',
    description:
      'Crea un nuevo usuario con correo. No se pueden crear 2 usuarios con el mismo correo.'
  })
  @ApiBody({
    description: 'Datos del usuario a crear',
    type: CreateUsuarioDto,
    required: true
  })
  @ApiResponse({
    status: 201,
    description: 'Usuario creado exitosamente',
    type: CreateUsuarioDto,
  })
  @ApiResponse({
    status: 409,
    description: 'Conflicto: El usuario con el correo proporcionado ya existe',
  })
  @Post()
  create(@Body() createUsuarioDto: CreateUsuarioDto) {
    try {
      return this.usuarioService.create(createUsuarioDto);
    } catch (error) {
      throw new ConflictException(error.message);
    }
  }

  @ApiTags('Solo Lectura')
  @ApiOperation({
    summary: 'Lista de todos los usuarios',
    description:
      'Obtiene todos los usuarios creados en el sistema. No requiere parámetros.'
  })
  @ApiQuery({
    name: 'nombre',
    description: 'Nombre del usuario que se desea buscar',
    required: false,
    example: 'Jorge'
  })
  @ApiOkResponse({
    description: 'Lista de usuarios obtenida exitosamente',
    type: [GetUsuarioDto],
  })
  @Get()
  findAll(@Query('nombre') nombre?: string) {


    /**
     * EJEMPLO INSTANCIA INICIO
     * COMPRUEBA SI UN OBJETO ES INSTANCIA DE UNA CLASE ESPECÍFICA O DE UNA CLASE PADRE
     * */
    const dto = new UsuarioNoExisteError('');
    if (dto instanceof CorreoOcupadoError) {
      console.log('ES INSTANCIA DE CorreoOcupadoError');
    } else {
      console.log('NO ES INSTANCIA DE CorreoOcupadoError');
    }

    if (dto instanceof UsuarioNoExisteError) {
      console.log('ES INSTANCIA DE UsuarioNoExisteError');
    } else {
      console.log('NO ES INSTANCIA DE UsuarioNoExisteError');
    }

    if (dto instanceof Error) {
      console.log('ES INSTANCIA DE Error');
    } else {
      console.log('NO ES INSTANCIA DE Error');
    }
    /* EJEMPLO INSTANCIA FIN  */


    return this.usuarioService.findAll(nombre);
  }

  @ApiTags('Solo Lectura')
  @ApiOperation({
    summary: 'Buscar usuario por correo',
    description:
      'Obtiene un usuario a partir de su correo. Requiere el parámetro correo.'
  })
  @ApiParam({
    name: 'correo',
    description: 'Correo del usuario que se desea buscar',
    required: true,
    example: 'jorge@gmail.com'
  })
  @ApiOkResponse({
    description: 'Lista de usuarios obtenida exitosamente',
    type: GetUsuarioDto,
  })
  @Get(':correo')
  findOne(@Param('correo') correo: string) {
    try {
      return this.usuarioService.findOne(correo);
    } catch (error) {
      console.log(error.message);
      throw error;
    }
  }

  @ApiTags('Operaciones de Escritura')
  @ApiOperation({
    summary: 'Actualizar contraseña',
    description:
      'Actualiza la contraseña de un usuario a partir de su correo. Requiere el parámetro correo y la contraseña.'
  })
  @ApiParam({
    name: 'correo',
    description: 'Correo del usuario que se desea actualizar',
    required: true,
    example: 'jorge@gmail.com'
  })
  @ApiBody({
    description: 'Nueva contraseña del usuario',
    type: UpdatePassDto,
    required: true
  })
  @ApiOkResponse({
    description: 'Lista de usuarios obtenida exitosamente',
    type: GetUsuarioDto,
  })
  @ApiResponse({
    status: 404,
    description: 'Not Found: El usuario con el correo proporcionado no existe',
    type: GetUsuarioDto,
  })
  @Patch(':correo')
  updatePass(@Param('correo') correo: string, @Body() updatePassDto: UpdatePassDto) {
    try {
      return this.usuarioService.updatePass(correo, updatePassDto);
    } catch (error) {
      throw new NotFoundException(error.message);
    }
  }


  @ApiTags('Operaciones de Escritura')
  @ApiOperation({
    summary: 'Actualizar contraseña',
    description:
      'Actualiza la contraseña de un usuario a partir de su correo. Requiere el parámetro correo y la contraseña.'
  })
  @ApiParam({
    name: 'correo',
    description: 'Correo del usuario que se desea actualizar',
    required: true,
    example: 'jorge@gmail.com'
  })
  @ApiBody({
    description: 'Nueva contraseña del usuario',
    type: UpdateUsuarioDto,
    required: true
  })
  @ApiOkResponse({
    description: 'Usuario actualizado exitosamente',
    type: GetUsuarioDto,
  })
  @ApiResponse({
    status: 400,
    description: 'Bad Request: El correo proporcionado no tiene un formato válido',
  })
  @ApiResponse({
    status: 404,
    description: 'Not Found: El usuario con el correo proporcionado no existe',
  })
  @ApiResponse({
    status: 409,
    description: 'Conflicto: El usuario con el correo proporcionado ya existe',
  })
  @Put(':correo')
  update(@Param('correo') correo: string, @Body() updateUsuarioDto: UpdateUsuarioDto) {
    try {
      return this.usuarioService.update(correo, updateUsuarioDto);
    } catch (error) {
      if (error instanceof CorreoOcupadoError) {
        throw new ConflictException(error.message);
      }
      if (error instanceof UsuarioNoExisteError) {
        throw new NotFoundException(error.message);
      }
      throw new BadRequestException(error.message);
    }
  }

  @ApiTags('Operaciones de Escritura')
  @ApiOperation({
    summary: 'Eliminar usuario',
    description:
      'Elimina un usuario a partir de su correo. Requiere el parámetro correo.'
  })
  @ApiParam({
    name: 'correo',
    description: 'Correo del usuario que se desea eliminar',
    required: true,
    example: 'jorge@gmail.com'
  })
  @ApiHeader({
    name: 'DeletePass',
    description: 'Contraseña para autorizar la eliminación del usuario',
    required: true,
    example: '1234'
  })
  @ApiOkResponse({
    description: 'Usuario eliminado exitosamente',
    type: GetUsuarioDto,
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized: La contraseña proporcionada no es válida para eliminar el usuario',
  })
  @ApiResponse({
    status: 404,
    description: 'Not Found: El usuario con el correo proporcionado no existe',
  })
  @Delete(':correo')
  remove(@Param('correo') correo: string, @Headers('DeletePass') pass: string) {
    if (pass !== '1234') {
      throw new UnauthorizedException('La contraseña proporcionada no es válida para eliminar el usuario.');
    }
    try {
      return this.usuarioService.remove(correo);
    } catch (error) {
      console.log(error.message);
      console.log(error.stack);
      throw new NotFoundException(error.message);
    } finally {
      console.log(`Intento de eliminación del usuario con correo: ${correo}`);
    }
  }
}
