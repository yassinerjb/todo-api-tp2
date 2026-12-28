import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Role } from '../../user/enums/role.enum';
import { RequestWithUser } from '../../common/types/request-with-user';

/**
 * Custom Guard (TP2, slide 13): grants access only to users whose role is
 * 'admin'. Always combine with `JwtAuthGuard` FIRST
 * (`@UseGuards(JwtAuthGuard, AdminGuard)`) — this guard only reads
 * `request.user.role`, it does not authenticate the request itself.
 *
 * It checks a single string equality, not membership in a fixed/hardcoded
 * list of roles: the app owner can introduce new roles at any time (see
 * Role enum's comment) without ever having to touch this guard.
 */
@Injectable()
export class AdminGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<RequestWithUser>();

    if (request.user?.role !== Role.ADMIN) {
      throw new ForbiddenException(
        'Cette ressource est réservée aux administrateurs.',
      );
    }

    return true;
  }
}
