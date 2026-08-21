import { Injectable, NestMiddleware } from '@nestjs/common';

@Injectable()
export class RequestIdMiddleware implements NestMiddleware {

  use(req: any, res: any, next: () => void) {
    const id = crypto.randomUUID();
    req.id = id;
    req.headers['x-request-id'] = id;
    // res.headers['x-request-id'] = id;
    if (req.body) {
      req.body.requestId = id;
      req.body.correo = req.body.correo.toUpperCase();
    }
    // res.status(200).json({ message: 'Middleware ejecutado correctamente' });
    next();
  }

}
