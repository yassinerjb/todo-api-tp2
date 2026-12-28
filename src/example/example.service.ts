import { Inject, Injectable } from '@nestjs/common';
import { UUID_PROVIDER } from '../common/constants/providers.constants';

/**
 * Small service whose only purpose is to prove that the `uuid` provider
 * exposed by CommonModule is correctly injected, without having to import
 * CommonModule here (it is @Global).
 */
@Injectable()
export class ExampleService {
  constructor(
    @Inject(UUID_PROVIDER)
    private readonly generateUuid: () => string,
  ) {}

  generateId(): string {
    return this.generateUuid();
  }
}
