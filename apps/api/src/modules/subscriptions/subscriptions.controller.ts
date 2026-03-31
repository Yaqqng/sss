import { Controller, Get, Headers, Post } from '@nestjs/common';
import { SubscriptionsService } from './subscriptions.service';

@Controller('cabinet/subscription')
export class SubscriptionsController {
  constructor(private readonly subscriptionsService: SubscriptionsService) {}

  @Get()
  getSubscription(@Headers('x-user-id') userId?: string) {
    return this.subscriptionsService.getCurrent(userId);
  }

  @Post('refresh')
  refreshFromRemnawave(@Headers('x-user-id') userId?: string) {
    return this.subscriptionsService.refresh(userId);
  }
}
