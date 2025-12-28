import { Module } from '@nestjs/common';
import { NetworkingModule } from '../networking/networking.module';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';

import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { JwtStrategy } from '../../../../core/jwt.strategy';
import type { StringValue } from 'ms';

@Module({
  imports: [
    NetworkingModule,
    PassportModule,
    JwtModule.registerAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        const secret = config.get<string>('jwt.secret', 'dev_secret');

        const expiresIn = config.get<StringValue | number>(
          'jwt.expiresIn',
          '1h',
        );

        return {
          secret,
          signOptions: { expiresIn },
        };
      },
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy],
})
export class AuthModule {}
