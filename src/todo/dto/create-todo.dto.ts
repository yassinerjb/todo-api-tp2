import { IsEnum, IsNotEmpty, IsOptional, IsString, Length, MinLength } from 'class-validator';
import { StatusEnum } from '../enums/status.enum';
import { VALIDATION_MESSAGES } from '../../common/validation/validation-messages';

export class CreateTodoDto {
  @IsString()
  @IsNotEmpty({ message: VALIDATION_MESSAGES.NAME_REQUIRED })
  @Length(3, 10, { message: VALIDATION_MESSAGES.NAME_LENGTH })
  name: string;

  @IsString()
  @IsNotEmpty({ message: VALIDATION_MESSAGES.DESCRIPTION_REQUIRED })
  @MinLength(10, { message: VALIDATION_MESSAGES.DESCRIPTION_MIN_LENGTH })
  description: string;

  @IsOptional()
  @IsEnum(StatusEnum, { message: VALIDATION_MESSAGES.STATUS_INVALID })
  status?: StatusEnum;
}
