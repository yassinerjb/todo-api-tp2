import { Global, Module } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { UUID_PROVIDER } from './constants/providers.constants';

/**
 * CommonModule gathers everything that is shared by (almost) every other
 * module of the application (providers, helpers, base classes...).
 *
 * It is declared `@Global()` on purpose: since it is meant to be used all
 * over the app, we don't want every single feature module to re-import it
 * explicitly. It still has to be imported ONCE (in AppModule) for its
 * providers to be registered, but afterwards `UUID_PROVIDER` becomes
 * injectable anywhere without importing CommonModule again.
 */
@Global()
@Module({
  providers: [
    {
      provide: UUID_PROVIDER,
      // `uuid` exposes plain functions, not a class: there is nothing to
      // instantiate, so a class provider (`provide: UuidService`) does not
      // make sense here. A `useValue` custom provider is the right fit: it
      // simply binds the token to the `v4` function itself.
      useValue: uuidv4,
    },
  ],
  exports: [UUID_PROVIDER],
})
export class CommonModule {}
