import { Module } from '@nestjs/common';
import { NetworkingModule } from '../networking/networking.module';
import { HealthController } from './health.controller';

@Module({
  imports: [NetworkingModule],
  controllers: [HealthController],
})
export class HealthModule {}
