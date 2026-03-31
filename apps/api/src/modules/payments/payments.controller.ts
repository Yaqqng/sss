import { Body, Controller, Get, Headers, Post } from '@nestjs/common';
import { PaymentsService } from './payments.service';

@Controller()
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Get('cabinet/payments')
  getHistory(@Headers('x-user-id') userId?: string) {
    return this.paymentsService.getHistory(userId);
  }

  @Post('cabinet/payments/create')
  createPayment(
    @Headers('x-user-id') userId: string | undefined,
    @Body() body: { planCode: 'm1' | 'm3' | 'm6' | 'm12' },
  ) {
    return this.paymentsService.createPayment(userId, body.planCode);
  }

  @Post('webhooks/platega')
  handleWebhook(@Body() body: { eventId: string; type: string; payload: unknown }) {
    return this.paymentsService.acceptWebhook(body);
  }
}
