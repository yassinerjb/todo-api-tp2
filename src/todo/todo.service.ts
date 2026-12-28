import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TodoEntity } from './entities/todo.entity';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';
import { SearchTodoDto } from './dto/search-todo.dto';
import { StatusEnum } from './enums/status.enum';

export interface Paginated<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
}

export interface StatusCount {
  status: StatusEnum;
  count: number;
}

@Injectable()
export class TodoService {
  constructor(
    @InjectRepository(TodoEntity)
    private readonly todoRepository: Repository<TodoEntity>,
  ) {}

  /**
   * Version 1: `save()` accepts any plain (`DeepPartial<TodoEntity>`) object
   * directly. TypeORM infers whether to INSERT or UPDATE from the presence
   * of a primary key, so passing a DTO without `id` triggers an INSERT.
   * Quick to write, but the object that comes back from `save()` is not
   * guaranteed to go through the entity's own defaults/hooks the same way
   * an explicit instance would.
   */
  async addTodo(
    createTodoDto: CreateTodoDto,
    userId: number,
  ): Promise<TodoEntity> {
    return this.todoRepository.save({ ...createTodoDto, userId });
  }

  /**
   * Version 2: `create()` first builds a real `TodoEntity` instance (so any
   * default value or entity-level logic applies), and `save()` then persists
   * that instance. This is the pattern generally recommended by TypeORM/Nest
   * docs; both versions are kept here on purpose to compare them.
   */
  async addTodoWithEntityInstance(
    createTodoDto: CreateTodoDto,
    userId: number,
  ): Promise<TodoEntity> {
    const todo = this.todoRepository.create({ ...createTodoDto, userId });
    return this.todoRepository.save(todo);
  }

  async findAll(searchTodoDto: SearchTodoDto): Promise<Paginated<TodoEntity>> {
    const { search, status, page = 1, limit = 10 } = searchTodoDto;

    const queryBuilder = this.todoRepository.createQueryBuilder('todo');

    if (search) {
      queryBuilder.andWhere(
        '(todo.name LIKE :search OR todo.description LIKE :search)',
        { search: `%${search}%` },
      );
    }

    if (status) {
      queryBuilder.andWhere('todo.status = :status', { status });
    }

    queryBuilder
      .orderBy('todo.id', 'ASC')
      .skip((page - 1) * limit)
      .take(limit);

    const [items, total] = await queryBuilder.getManyAndCount();

    return { items, total, page, limit };
  }

  async findOne(id: number): Promise<TodoEntity> {
    const todo = await this.todoRepository.findOneBy({ id });

    if (!todo) {
      throw new NotFoundException(`Todo with id ${id} not found`);
    }

    return todo;
  }

  async updateTodo(
    id: number,
    updateTodoDto: UpdateTodoDto,
    userId: number,
  ): Promise<TodoEntity> {
    // Ensures a 404 is thrown before attempting the update, and loads the
    // todo so its owner can be checked.
    const todo = await this.findOne(id);
    this.ensureOwner(todo, userId);

    await this.todoRepository.update(id, updateTodoDto);

    return this.findOne(id);
  }

  async deleteTodo(id: number, userId: number): Promise<void> {
    const todo = await this.findOne(id);
    this.ensureOwner(todo, userId);

    await this.todoRepository.delete(id);
  }

  async softDeleteTodo(id: number, userId: number): Promise<void> {
    const todo = await this.findOne(id);
    this.ensureOwner(todo, userId);

    await this.todoRepository.softDelete(id);
  }

  async restoreTodo(id: number): Promise<void> {
    const result = await this.todoRepository.restore(id);

    if (result.affected === 0) {
      throw new NotFoundException(`Todo with id ${id} not found`);
    }
  }

  /**
   * Single query returning the number of todos for each of the 3 statuses,
   * using GROUP BY instead of running one COUNT query per status.
   */
  async countByStatus(): Promise<StatusCount[]> {
    const rows = await this.todoRepository
      .createQueryBuilder('todo')
      .select('todo.status', 'status')
      .addSelect('COUNT(todo.id)', 'count')
      .groupBy('todo.status')
      .getRawMany<{ status: StatusEnum; count: string }>();

    // Make sure every status appears even when its count is 0.
    const counts = new Map(
      Object.values(StatusEnum).map((status) => [status, 0]),
    );
    for (const row of rows) {
      counts.set(row.status, Number(row.count));
    }

    return Array.from(counts, ([status, count]) => ({ status, count }));
  }

  /**
   * Only the user who created a todo (its `userId`) may update/delete it.
   * `userId` comes from AuthUserMiddleware (or, later, the real JWT guard).
   */
  private ensureOwner(todo: TodoEntity, userId: number): void {
    if (todo.userId !== userId) {
      throw new ForbiddenException(
        'Vous ne pouvez modifier ou supprimer que les todos que vous avez créés.',
      );
    }
  }
}
