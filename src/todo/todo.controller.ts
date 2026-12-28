import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { TodoService } from './todo.service';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';
import { SearchTodoDto } from './dto/search-todo.dto';
import type { RequestWithUser } from '../common/types/request-with-user';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('todo')
export class TodoController {
  constructor(private readonly todoService: TodoService) {}

  // Only the "persistence" (write) routes require a connected user — same
  // scope AuthUserMiddleware used to cover, now enforced by the real guard.
  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Body() createTodoDto: CreateTodoDto, @Req() req: RequestWithUser) {
    return this.todoService.addTodo(createTodoDto, req.user!.userId);
  }

  // Kept to compare the two ways of inserting a row (see TodoService).
  @UseGuards(JwtAuthGuard)
  @Post('alt')
  createWithEntityInstance(
    @Body() createTodoDto: CreateTodoDto,
    @Req() req: RequestWithUser,
  ) {
    return this.todoService.addTodoWithEntityInstance(
      createTodoDto,
      req.user!.userId,
    );
  }

  // GET /todo/stats/by-status must be declared BEFORE GET /todo/:id,
  // otherwise Nest would try to match "stats" against the :id param.
  @Get('stats/by-status')
  countByStatus() {
    return this.todoService.countByStatus();
  }

  @Get()
  findAll(@Query() searchTodoDto: SearchTodoDto) {
    return this.todoService.findAll(searchTodoDto);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.todoService.findOne(id);
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateTodoDto: UpdateTodoDto,
    @Req() req: RequestWithUser,
  ) {
    return this.todoService.updateTodo(id, updateTodoDto, req.user!.userId);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', ParseIntPipe) id: number, @Req() req: RequestWithUser) {
    return this.todoService.deleteTodo(id, req.user!.userId);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id/soft')
  @HttpCode(HttpStatus.NO_CONTENT)
  softRemove(
    @Param('id', ParseIntPipe) id: number,
    @Req() req: RequestWithUser,
  ) {
    return this.todoService.softDeleteTodo(id, req.user!.userId);
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id/restore')
  restore(@Param('id', ParseIntPipe) id: number) {
    return this.todoService.restoreTodo(id);
  }
}
