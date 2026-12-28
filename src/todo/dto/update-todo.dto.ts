import { IsEnum, IsOptional, IsString, Length, MinLength } from 'class-validator';
import { StatusEnum } from '../enums/status.enum';
import { VALIDATION_MESSAGES } from '../../common/validation/validation-messages';

/**
 * Update DTO: written on its own (not with NestJS's `PartialType(CreateTodoDto)`
 * helper) so that every rule can be explained independently, as asked.
 * No field is required, but the size constraints from the creation DTO are
 * kept whenever a field IS provided.
 */
export class UpdateTodoDto {
  @IsOptional()
  @IsString()
  @Length(3, 10, { message: VALIDATION_MESSAGES.NAME_LENGTH })
  name?: string;

  @IsOptional()
  @IsString()
  @MinLength(10, { message: VALIDATION_MESSAGES.DESCRIPTION_MIN_LENGTH })
  description?: string;

  @IsOptional()
  @IsEnum(StatusEnum, { message: VALIDATION_MESSAGES.STATUS_INVALID })
  status?: StatusEnum;
}
