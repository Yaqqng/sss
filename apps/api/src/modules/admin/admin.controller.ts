import { Body, Controller, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { AdminService } from './admin.service';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';

@UseGuards(RolesGuard)
@Controller('admin')
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Get('users')
  @Roles('support', 'superadmin')
  listUsers(@Query('search') search?: string) {
    return this.adminService.listUsers(search ?? '');
  }

  @Get('users/:id/payments')
  @Roles('support', 'superadmin')
  userPayments(@Param('id') userId: string) {
    return this.adminService.getUserPayments(userId);
  }

  @Patch('subscriptions/:id/url')
  @Roles('superadmin')
  updateSubscriptionUrl(@Param('id') id: string, @Body() body: { subscriptionUrl: string }) {
    return this.adminService.updateSubscriptionUrl(id, body.subscriptionUrl);
  }

  @Post('subscriptions/:id/disable')
  @Roles('superadmin')
  disableSubscription(@Param('id') id: string) {
    return this.adminService.disableSubscription(id);
  }

  @Post('subscriptions/:id/sync')
  @Roles('support', 'superadmin')
  syncSubscription(@Param('id') id: string) {
    return this.adminService.syncSubscription(id);
  }

  @Get('audit-logs')
  @Roles('support', 'superadmin')
  getAuditLogs() {
    return this.adminService.getAuditLogs();
  }
}
