import { IsNotEmpty, IsString } from 'class-validator';

/**
 * Minimal, master-branch-only DTO (just a username). The `auth` branch
 * replaces the registration flow with RegisterDto (username/email/password).
 */
export class CreateUserDto {
  @IsString()
  @IsNotEmpty()
  username: string;
}
