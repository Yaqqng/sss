import { Controller, Param, Post } from '@nestjs/common';
import { IntegrationsService } from './integrations.service';

@Controller('integrations/remnawave')
export class IntegrationsController {
  constructor(private readonly integrationsService: IntegrationsService) {}

  @Post('sync/:userId')
  sync(@Param('userId') userId: string) {
    return this.integrationsService.syncUser(userId);
  }

  @Post('disable/:userId')
  disable(@Param('userId') userId: string) {
    return this.integrationsService.disableUserSubscription(userId);
  }
}
