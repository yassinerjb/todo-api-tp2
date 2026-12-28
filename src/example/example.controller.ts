import { Controller, Get } from '@nestjs/common';
import { ExampleService } from './example.service';

/**
 * GET /example/uuid -> demonstrates that the UUID_PROVIDER injected in
 * ExampleService works end to end.
 */
@Controller('example')
export class ExampleController {
  constructor(private readonly exampleService: ExampleService) {}

  @Get('uuid')
  generateUuid(): { uuid: string } {
    return { uuid: this.exampleService.generateId() };
  }
}
