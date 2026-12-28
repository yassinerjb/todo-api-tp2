/**
 * Shared secret used to sign/verify the JWTs of this TP.
 *
 * It is intentionally a hard-coded constant (not read from an env var):
 * at this stage of the TP, authentication is only *simulated* by a
 * middleware (see AuthUserMiddleware) — there is no real login endpoint
 * yet, so there is no secret to actually protect. The real AuthModule
 * (built later, on the `auth` branch) still reuses this same constant so
 * both the middleware-based and the Passport-based tokens stay compatible.
 */
export const JWT_SECRET = 'tp2-nestjs-rt4-fake-secret';
