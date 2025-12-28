import { Injectable } from '@nestjs/common';
import { NetworkingService } from '../networking/networking.service';
import { RegisterRequestDto } from './dto/register.request.dto';
import { UserRto } from 'common/auth/rto/user.rto';
import { LoginRequestDto } from './dto/login.request.dto';
import { LoginUserMessageDto } from 'common/auth/dto/login-user.message.dto';
import { LoginResponseRto } from './rto/login.response.rto';
import { JwtService } from '@nestjs/jwt';
import { LoginUserResponseRto } from 'common/auth/rto/login-user.response.rto';

type AccessTokenPayload = {
  sub: string;
  email: string;
};

@Injectable()
export class AuthService {
  constructor(
    private readonly networkingService: NetworkingService,
    private readonly jwtService: JwtService,
  ) {}

  register(dto: RegisterRequestDto): Promise<UserRto> {
    return this.networkingService.register(dto);
  }

  listUsers(): Promise<UserRto[]> {
    return this.networkingService.listUsers();
  }

  async generateAccessToken(payload: AccessTokenPayload): Promise<string> {
    const token: unknown = await this.jwtService.signAsync(payload);
    if (typeof token !== 'string') {
      throw new Error('JWT signing did not return a string token');
    }
    return token;
  }

  async login(dto: LoginRequestDto): Promise<LoginResponseRto> {
    const msg: LoginUserMessageDto = {
      email: dto.email,
      password: dto.password,
    };
    const user: LoginUserResponseRto = await this.networkingService.login(msg);

    const accessToken = await this.generateAccessToken({
      sub: user.id,
      email: user.email,
    });

    return { accessToken };
  }
}
