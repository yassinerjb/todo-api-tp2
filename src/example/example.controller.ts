import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { sign } from 'jsonwebtoken';
import { ExampleService } from './example.service';
import { JWT_SECRET } from '../common/constants/jwt.constants';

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

  /**
   * Dev helper only: mints a JWT containing `{ userId }`, signed with the
   * same secret AuthUserMiddleware verifies against. Before the real
   * AuthModule/login exists, this is how a caller obtains a value to put in
   * the `auth-user` header to exercise the simulated-auth exercise.
   */
  @Get('fake-token/:userId')
  generateFakeToken(@Param('userId', ParseIntPipe) userId: number): {
    token: string;
  } {
    return { token: sign({ userId }, JWT_SECRET) };
  }
}
