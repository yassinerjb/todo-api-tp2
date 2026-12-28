import { Injectable, NestMiddleware } from '@nestjs/common';
import { Response, NextFunction } from 'express';
import { verify, JwtPayload } from 'jsonwebtoken';
import { JWT_SECRET } from '../constants/jwt.constants';
import { RequestWithUser } from '../types/request-with-user';

/**
 * Simulates an authentication step, before the real one (Passport) exists.
 *
 * Applied only to the "persistence" (write) routes of TodoController
 * (see TodoModule): it looks for an `auth-user` header containing a JWT,
 * decodes it, and injects `{ userId }` into `request.user` so the
 * controller/service can use it (ownership check on update/delete).
 *
 * If the header is missing, the token is invalid, or it has no `userId`
 * claim, the request is rejected here directly (403) — it never reaches
 * the controller.
 */
@Injectable()
export class AuthUserMiddleware implements NestMiddleware {
  use(req: RequestWithUser, res: Response, next: NextFunction) {
    const token = req.header('auth-user');

    if (!token) {
      res.status(403).json({
        statusCode: 403,
        message: "Accès refusé : header 'auth-user' manquant.",
      });
      return;
    }

    let payload: JwtPayload | string;
    try {
      payload = verify(token, JWT_SECRET);
    } catch {
      res.status(403).json({
        statusCode: 403,
        message: "Accès refusé : token 'auth-user' invalide.",
      });
      return;
    }

    const userId =
      typeof payload === 'object' ? (payload as JwtPayload).userId : undefined;

    if (userId === undefined || userId === null) {
      res.status(403).json({
        statusCode: 403,
        message: "Accès refusé : le token ne contient pas de userId.",
      });
      return;
    }

    req.user = { userId: Number(userId) };
    next();
  }
}
