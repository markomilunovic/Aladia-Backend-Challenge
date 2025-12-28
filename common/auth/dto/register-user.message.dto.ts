import { IsEmail, IsString, MinLength } from 'class-validator';

export class RegisterUserMessageDto {
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(8)
  password: string;
}
