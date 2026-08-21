import { Injectable, NestMiddleware } from '@nestjs/common';

@Injectable()
export class LoggerMiddleware implements NestMiddleware {

  use(req: any, res: any, next: () => void) {
    console.log('Request...');
    console.log(req.method, req.originalUrl);
    if (req.body) {
      console.log(req.body);
    }
    // console.log(req.headers);;

    // res.status(200).json({ message: 'Middleware ejecutado correctamente' });

    next();
  }

}
