import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { AUTH_PATTERNS } from 'common/patterns/auth-patterns';

@Controller()
export class HealthController {
  @MessagePattern(AUTH_PATTERNS.HEALTH)
  health(): { status: 'ok' } {
    return { status: 'ok' };
  }
}
