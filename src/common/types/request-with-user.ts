import { Request } from 'express';

/**
 * Shape injected into `request` once a caller is identified — whether by
 * the simulated AuthUserMiddleware (decodes a hand-made JWT from the
 * `auth-user` header) or, later, by the real Passport JWT strategy.
 * Both paths agree on this same minimal shape so the rest of the app
 * (controllers, guards) does not need to know which one ran.
 */
export interface AuthenticatedUser {
  userId: number;
  // Only present once the request went through the real Passport JWT guard
  // (AuthUserMiddleware, kept only for comparison, never sets it).
  role?: string;
}

export interface RequestWithUser extends Request {
  user?: AuthenticatedUser;
}
