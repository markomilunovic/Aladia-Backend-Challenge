import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom, timeout } from 'rxjs';
import { AUTH_PATTERNS } from 'common/patterns/auth-patterns';
import { UserRto } from 'common/auth/rto/user.rto';
import { LoginUserMessageDto } from 'common/auth/dto/login-user.message.dto';
import { LoginUserResponseRto } from 'common/auth/rto/login-user.response.rto';

@Injectable()
export class NetworkingService {
  constructor(
    @Inject('AUTH_SERVICE') private readonly authClient: ClientProxy,
  ) {}

  async health(): Promise<{ status: 'ok' }> {
    return firstValueFrom(
      this.authClient
        .send<{ status: 'ok' }, Record<string, never>>(AUTH_PATTERNS.HEALTH, {})
        .pipe(timeout(2000)),
    );
  }

  async register(payload: {
    email: string;
    password: string;
  }): Promise<UserRto> {
    return firstValueFrom(
      this.authClient
        .send<
          UserRto,
          { email: string; password: string }
        >(AUTH_PATTERNS.REGISTER, payload)
        .pipe(timeout(5000)),
    );
  }

  async listUsers(): Promise<UserRto[]> {
    return firstValueFrom(
      this.authClient
        .send<UserRto[], Record<string, never>>(AUTH_PATTERNS.LIST_USERS, {})
        .pipe(timeout(5000)),
    );
  }

  async login(payload: LoginUserMessageDto): Promise<LoginUserResponseRto> {
    return firstValueFrom(
      this.authClient
        .send<
          LoginUserResponseRto,
          LoginUserMessageDto
        >(AUTH_PATTERNS.LOGIN, payload)
        .pipe(timeout(5000)),
    );
  }
}
