import { IsString, IsNotEmpty } from 'class-validator';

/**
 * Deliberately `role: string`, not `@IsEnum(Role)`: the admin using this
 * endpoint must be able to grant a role that did not exist in the code
 * when it was written (see Role enum's comment on this same subject).
 */
export class UpdateRoleDto {
  @IsString()
  @IsNotEmpty()
  role: string;
}
