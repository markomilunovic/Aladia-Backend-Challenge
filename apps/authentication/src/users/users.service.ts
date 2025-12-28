import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { RpcException } from '@nestjs/microservices';
import * as bcrypt from 'bcrypt';
import { UsersRepository } from './users.repository';
import { UserDocument } from './schemas/user-schema';
import { RegisterUserMessageDto } from 'common/auth/dto/register-user.message.dto';
import { UserRto } from 'common/auth/rto/user.rto';
import { LoginUserMessageDto } from 'common/auth/dto/login-user.message.dto';
import { LoginUserResponseRto } from 'common/auth/rto/login-user.response.rto';

@Injectable()
export class UsersService {
  constructor(private readonly usersRepository: UsersRepository) {}

  async register(dto: RegisterUserMessageDto): Promise<UserRto> {
    const email = dto.email.toLowerCase().trim();

    const existingUser = await this.usersRepository.findByEmail(email);
    if (existingUser) {
      throw new RpcException(new ConflictException('Email already registered'));
    }

    const passwordHash = await bcrypt.hash(dto.password, 10);

    const created = await this.usersRepository.createUser({
      email,
      passwordHash,
    });

    return this.toUserRto(created);
  }

  async listUsers(): Promise<UserRto[]> {
    const users = await this.usersRepository.findAll();
    return users.map((u) => this.toUserRto(u));
  }

  private toUserRto(user: UserDocument): UserRto {
    return {
      id: user._id.toString(),
      email: user.email,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }

  async login(dto: LoginUserMessageDto): Promise<LoginUserResponseRto> {
    const email = dto.email.toLowerCase().trim();

    const user = await this.usersRepository.findByEmail(email);
    if (!user) {
      throw new RpcException(new UnauthorizedException('Invalid credentials'));
    }

    const ok = await bcrypt.compare(dto.password, user.passwordHash);
    if (!ok) {
      throw new RpcException(new UnauthorizedException('Invalid credentials'));
    }

    return { id: user._id.toString(), email: user.email };
  }
}
