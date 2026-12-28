import { MiddlewareConsumer, Module, NestModule, RequestMethod } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TodoController } from './todo.controller';
import { TodoService } from './todo.service';
import { TodoEntity } from './entities/todo.entity';
import { AuthUserMiddleware } from '../common/middleware/auth-user.middleware';

@Module({
  imports: [TypeOrmModule.forFeature([TodoEntity])],
  controllers: [TodoController],
  providers: [TodoService],
})
export class TodoModule implements NestModule {
  // Only the "persistence" (write) routes require the simulated
  // authentication: reading todos (GET) stays public.
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(AuthUserMiddleware).forRoutes(
      { path: 'todo', method: RequestMethod.POST },
      { path: 'todo/alt', method: RequestMethod.POST },
      { path: 'todo/:id', method: RequestMethod.PATCH },
      { path: 'todo/:id', method: RequestMethod.DELETE },
      { path: 'todo/:id/soft', method: RequestMethod.DELETE },
      { path: 'todo/:id/restore', method: RequestMethod.PATCH },
    );
  }
}
