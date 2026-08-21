import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { UsuarioModule } from './usuario/usuario.module';
import { ValidationPipe } from '@nestjs/common';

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

  app.useGlobalPipes(new ValidationPipe({
    transform: true,
    // whitelist: true,
    // forbidNonWhitelisted: true
  }));

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
