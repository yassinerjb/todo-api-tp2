import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { JWT_SECRET } from '../../common/constants/jwt.constants';
import { AuthenticatedUser } from '../../common/types/request-with-user';

interface JwtPayload {
  userId: number;
  role: string;
}

/**
 * Real authentication, replacing AuthUserMiddleware's simulation.
 *
 * Registered as the `'jwt'` Passport strategy; `JwtAuthGuard` (an
 * `AuthGuard('jwt')`) triggers it on every route it protects. Passport:
 * 1) extracts the token (here, from the `Authorization: Bearer <token>`
 *    header — the standard place, unlike the ad-hoc `auth-user` header used
 *    by the simulation),
 * 2) verifies its signature against `JWT_SECRET`,
 * 3) calls `validate()` below with the decoded payload if valid.
 *
 * Whatever `validate()` returns becomes `request.user` — exactly the same
 * shape (`{ userId, role }`) the rest of the app (TodoController,
 * CvService...) already expects from `RequestWithUser`.
 */
@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: JWT_SECRET,
    });
  }

  validate(payload: JwtPayload): AuthenticatedUser {
    return { userId: payload.userId, role: payload.role };
  }
}
