import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { UsersService } from './users.service';
import { AUTH_PATTERNS } from 'common/patterns/auth-patterns';
import { RegisterUserMessageDto } from 'common/auth/dto/register-user.message.dto';
import { UserRto } from 'common/auth/rto/user.rto';
import { LoginUserMessageDto } from 'common/auth/dto/login-user.message.dto';
import { LoginUserResponseRto } from 'common/auth/rto/login-user.response.rto';

@Controller()
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @MessagePattern(AUTH_PATTERNS.REGISTER)
  register(payload: RegisterUserMessageDto): Promise<UserRto> {
    return this.usersService.register(payload);
  }

  @MessagePattern(AUTH_PATTERNS.LIST_USERS)
  listUsers(): Promise<UserRto[]> {
    return this.usersService.listUsers();
  }

  @MessagePattern(AUTH_PATTERNS.LOGIN)
  login(payload: LoginUserMessageDto): Promise<LoginUserResponseRto> {
    return this.usersService.login(payload);
  }
}
