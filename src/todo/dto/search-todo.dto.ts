import { IsEnum, IsOptional, IsString } from 'class-validator';
import { StatusEnum } from '../enums/status.enum';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto';
import { VALIDATION_MESSAGES } from '../../common/validation/validation-messages';

/**
 * Query params accepted by GET /todo.
 * - `search` is matched against name OR description (both optional).
 * - `status` is matched exactly, combined with AND against the search.
 * - page/limit (inherited) drive pagination.
 */
export class SearchTodoDto extends PaginationQueryDto {
  @IsOptional()
  @IsString()
  search?: string;

  @IsOptional()
  @IsEnum(StatusEnum, { message: VALIDATION_MESSAGES.STATUS_INVALID })
  status?: StatusEnum;
}
