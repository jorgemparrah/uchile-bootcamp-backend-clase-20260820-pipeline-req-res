import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsuarioModule } from './usuario/usuario.module';
import { LoggerMiddleware } from './usuario/middleware/logger.middleware';
import { RequestIdMiddleware } from './usuario/middleware/request-id.middleware';
import { UsuarioController } from './usuario/usuario.controller';

@Module({
  imports: [UsuarioModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule implements NestModule {

  configure(consumer: MiddlewareConsumer): void {
    consumer
      .apply(LoggerMiddleware, RequestIdMiddleware)
      .forRoutes(UsuarioController);
  }

}
