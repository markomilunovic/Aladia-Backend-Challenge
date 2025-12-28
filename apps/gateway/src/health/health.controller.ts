import { Controller, Get } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { NetworkingService } from '../networking/networking.service';

@ApiTags('health')
@Controller('health')
export class HealthController {
  constructor(private readonly networkingService: NetworkingService) {}

  @Get()
  @ApiOperation({
    summary: 'Gateway health check (includes auth microservice TCP check)',
  })
  @ApiOkResponse({
    schema: {
      example: {
        status: 'ok',
        dependencies: {
          authentication: { status: 'ok' },
        },
      },
    },
  })
  async health() {
    const auth = await this.networkingService.health();
    return {
      status: 'ok',
      dependencies: {
        authentication: auth,
      },
    };
  }
}
