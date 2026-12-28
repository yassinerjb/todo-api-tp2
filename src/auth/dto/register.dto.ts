import { IsEmail, IsString, Length, MinLength } from 'class-validator';

export class RegisterDto {
  @IsString()
  @Length(3, 20)
  username: string;

  @IsEmail()
  email: string;

  @IsString()
  @MinLength(8)
  password: string;

  // Note: there is deliberately NO `role` field here — every self-registered
  // account starts as a plain 'user' (see AuthService.register()). Roles are
  // only ever elevated through the admin-only endpoint (UserController +
  // AdminGuard), never chosen by the registering user.
}
