import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TodoController } from './todo.controller';
import { TodoService } from './todo.service';
import { TodoEntity } from './entities/todo.entity';

/**
 * `auth` branch (TP2, slide 10): "Désactiver le middleware".
 *
 * AuthUserMiddleware (src/common/middleware/auth-user.middleware.ts) is
 * kept in the codebase on purpose — to compare the simulated vs. the real
 * approach — but this module no longer calls `consumer.apply(...)` to wire
 * it in. The write routes of TodoController now rely on the real
 * `JwtAuthGuard` instead (see todo.controller.ts), which populates
 * `request.user` the same way the middleware used to.
 */
@Module({
  imports: [TypeOrmModule.forFeature([TodoEntity])],
  controllers: [TodoController],
  providers: [TodoService],
})
export class TodoModule {}
