/**
 * Injection token used to provide the `uuid` library through the DI container.
 * `uuid` only exports plain functions (no class), so a class-based provider is
 * not possible: we expose the `v4` function itself behind this token with a
 * `useValue` custom provider (see CommonModule).
 */
export const UUID_PROVIDER = 'UUID_PROVIDER';
