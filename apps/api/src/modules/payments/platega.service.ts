import { Injectable } from '@nestjs/common';

@Injectable()
export class PlategaService {
  private readonly merchantId = process.env.PLATEGA_MERCHANT_ID ?? '';
  private readonly apiKey = process.env.PLATEGA_API_KEY ?? '';
  private readonly webhookUrl = process.env.PLATEGA_WEBHOOK_URL ?? '';

  async createPaymentLink(input: { paymentId: string; amountRub: number; description: string }) {
    const configured = Boolean(this.merchantId && this.apiKey && this.webhookUrl);
    return {
      configured,
      provider: 'platega',
      paymentId: input.paymentId,
      paymentUrl: configured
        ? `https://platega.example/pay/${input.paymentId}`
        : 'https://platega.example/not-configured',
    };
  }
}
