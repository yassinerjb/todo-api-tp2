import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

/**
 * Thin wrapper around Passport's generic AuthGuard, bound to the 'jwt'
 * strategy registered in AuthModule. Used with `@UseGuards(JwtAuthGuard)`
 * to require a valid `Authorization: Bearer <token>` header.
 */
@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {}
