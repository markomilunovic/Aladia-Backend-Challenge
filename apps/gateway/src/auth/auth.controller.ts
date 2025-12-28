import {
  Body,
  Controller,
  Get,
  Post,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { RegisterRequestDto } from './dto/register.request.dto';
import { UserRto } from 'common/auth/rto/user.rto';
import { CacheInterceptor, CacheTTL } from '@nestjs/cache-manager';
import { SkipThrottle, Throttle } from '@nestjs/throttler';
import { LoginResponseRto } from './rto/login.response.rto';
import { LoginRequestDto } from './dto/login.request.dto';
import { AuthGuard } from '@nestjs/passport';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  @Throttle({ default: { ttl: 60, limit: 10 } })
  @ApiOperation({ summary: 'Register a new user' })
  @ApiOkResponse({ type: UserRto })
  register(@Body() dto: RegisterRequestDto): Promise<UserRto> {
    return this.authService.register(dto);
  }

  @Post('login')
  @ApiOperation({ summary: 'Login and receive JWT access token' })
  @ApiOkResponse({ type: LoginResponseRto })
  login(@Body() dto: LoginRequestDto): Promise<LoginResponseRto> {
    return this.authService.login(dto);
  }

  @Get('users')
  @SkipThrottle()
  @UseGuards(AuthGuard('jwt'))
  @UseInterceptors(CacheInterceptor)
  @CacheTTL(30)
  @ApiOperation({ summary: 'List all users (cached)' })
  @ApiOkResponse({ type: [UserRto] })
  listUsers(): Promise<UserRto[]> {
    return this.authService.listUsers();
  }
}
