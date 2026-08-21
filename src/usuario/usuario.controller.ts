import { BadRequestException, Body, ConflictException, Controller, DefaultValuePipe, Delete, Get, Headers, NotFoundException, Param, ParseIntPipe, Patch, Post, Put, Query, Req, Request, UnauthorizedException, UsePipes, ValidationPipe } from '@nestjs/common';
import { ApiBody, ApiHeader, ApiOkResponse, ApiOperation, ApiParam, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { GetUsuarioDto } from './dto/get-usuario.dto';
import { UpdatePassDto } from './dto/update-pass.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import { CorreoOcupadoError } from './error/correo-ocupado.error';
import { UsuarioNoExisteError } from './error/usuario-no-existe.error';
import { CorreoOcupadoPipe } from './pipes/correo-ocupado.pipe';
import { CorreoPipe } from './pipes/correo.pipe';
import { UsuarioNoExistePipe } from './pipes/usuario-no-existe.pipe';
import { UsuarioService } from './usuario.service';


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
    status: 400,
    description: 'Errores en los datos del usuario que se desea crear',
  })
  @ApiResponse({
    status: 409,
    description: 'Conflicto: El usuario con el correo proporcionado ya existe',
  })
  @UsePipes(new ValidationPipe({
    transform: true,
    whitelist: true,
    // forbidNonWhitelisted: true
  }))
  @Post()
  create(
    @Body() createUsuarioDto: CreateUsuarioDto,
    @Body('correo', CorreoOcupadoPipe) correo: string,
    @Request() req,
  ) {
    console.log(req.body);
    console.log(req.headers);
    console.log(req.method);
    console.log(req.originalUrl);
    return this.usuarioService.create(createUsuarioDto);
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

  @ApiQuery({
    name: 'edad',
    description: 'Edad del usuario que se desea buscar',
    required: false,
    example: 30
  })
  @ApiOkResponse({
    description: 'Lista de usuarios obtenida exitosamente',
    type: [GetUsuarioDto],
  })
  @Get()
  // Mensaje de error del ParseIntPipe
  findAll(@Req() req, @Query('nombre') nombre?: string, @Query('edad', new DefaultValuePipe(24),  new ParseIntPipe({
    exceptionFactory: (errors) => new BadRequestException('La edad debe ser un número entero válido')
  })) edad?: number) {
    console.log(req.body);
    console.log(req.headers);
    console.log(req.method);
    console.log(req.originalUrl);
    console.log("findAll nombre", nombre);
    console.log("findAll edad", edad);
    return this.usuarioService.findAll(nombre, edad);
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
  findOne(@Param('correo', CorreoPipe) correo: string, @Req() req) : GetUsuarioDto {
    console.log(req.body);
    console.log(req.headers);
    console.log(req.method);
    console.log(req.originalUrl);
    const usuario = this.usuarioService.findOne(correo);
    if (!usuario) {
      throw new NotFoundException(`El usuario con correo ${correo} no existe`);
    }
    return usuario;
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
  updatePass(@Param('correo', CorreoPipe, UsuarioNoExistePipe) correo: string, @Body() updatePassDto: UpdatePassDto) : GetUsuarioDto {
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
  @UsePipes(ValidationPipe)
  @Put(':correo')
  update(@Param('correo', CorreoPipe, UsuarioNoExistePipe) correo: string, @Body() updateUsuarioDto: UpdateUsuarioDto) : GetUsuarioDto {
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
  remove(@Param('correo', CorreoPipe, UsuarioNoExistePipe) correo: string, @Headers('DeletePass') pass: string) : GetUsuarioDto {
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
