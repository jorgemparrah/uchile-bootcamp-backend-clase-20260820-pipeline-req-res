import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { UsuarioModule } from './usuario/usuario.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = new DocumentBuilder()
    .setTitle('API de Usuarios')
    .setDescription('Gestionar usuarios')
    .setVersion('1.0.0')
    .addTag('Operaciones de Escritura')
    .addTag('Solo Lectura')
    .build();

  const document = SwaggerModule.createDocument(
    app, config,
  );

  SwaggerModule.setup(
    'api',
    app,
    document,
  );

  const config2 = new DocumentBuilder()
    .setTitle('API de Usuarios - Solo Recurso Usuario')
    .setDescription('Gestionar usuarios')
    .setVersion('1.0.0')
    .addTag('Solo Lectura')
    .addTag('Operaciones de Escritura')
    .addTag('Mixto')
    .build();

  const document2 = SwaggerModule.createDocument(
    app, config2, {
      include: [ UsuarioModule ]
    }
  );

  SwaggerModule.setup(
    'api-usuarios',
    app,
    document2,
  );

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
