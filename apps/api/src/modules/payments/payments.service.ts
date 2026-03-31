import { BadRequestException, Injectable } from '@nestjs/common';
import crypto from 'node:crypto';
import { DbService } from '../../common/db.service';
import { IntegrationsService } from '../integrations/integrations.service';
import { QueueService } from '../queue/queue.service';
import { PlategaService } from './platega.service';

const PRICES: Record<string, number> = {
  m1: 119,
  m3: 269,
  m6: 599,
  m12: 999,
};

const MONTHS_MAP: Record<string, number> = {
  m1: 1,
  m3: 3,
  m6: 6,
  m12: 12,
};

@Injectable()
export class PaymentsService {
  constructor(
    private readonly db: DbService,
    private readonly queueService: QueueService,
    private readonly integrationsService: IntegrationsService,
    private readonly plategaService: PlategaService,
  ) {}

  private resolveUserId(userId?: string) {
    return userId ?? this.db.users[0]?.id;
  }

  async getHistory(userId?: string) {
    const resolvedUserId = this.resolveUserId(userId);
    if (!resolvedUserId) return [];
    return this.db.payments.filter((payment) => payment.userId === resolvedUserId);
  }

  async createPayment(userId: string | undefined, planCode: 'm1' | 'm3' | 'm6' | 'm12') {
    const resolvedUserId = this.resolveUserId(userId);
    if (!resolvedUserId) {
      throw new BadRequestException('User not found');
    }
    const paymentId = crypto.randomUUID();
    const providerData = await this.plategaService.createPaymentLink({
      paymentId,
      amountRub: PRICES[planCode],
      description: `Eclipse plan ${planCode}`,
    });
    this.db.payments.push({
      id: paymentId,
      userId: resolvedUserId,
      planCode,
      amountRub: PRICES[planCode],
      status: 'pending',
      paymentUrl: providerData.paymentUrl,
      createdAt: new Date().toISOString(),
    });

    return {
      paymentId,
      status: 'pending',
      planCode,
      amountRub: PRICES[planCode],
      paymentUrl: providerData.paymentUrl,
      provider: 'platega',
    };
  }

  async acceptWebhook(body: { eventId: string; type: string; payload: unknown }) {
    if (this.db.webhookEvents.has(body.eventId)) {
      return { accepted: true, duplicate: true, eventId: body.eventId };
    }
    this.db.webhookEvents.add(body.eventId);
    await this.queueService.enqueue({
      queue: 'payment_webhook',
      payload: body,
      attempts: 8,
      backoffMs: 5_000,
    });
    await this.processWebhook(body);

    return {
      accepted: true,
      queue: 'payment_webhook',
      eventId: body.eventId,
      type: body.type,
    };
  }

  private async processWebhook(body: { eventId: string; type: string; payload: unknown }) {
    const payload = body.payload as { paymentId?: string; status?: string } | undefined;
    const paymentId = payload?.paymentId;
    if (!paymentId) return;
    const payment = this.db.payments.find((item) => item.id === paymentId);
    if (!payment) return;
    if (payload?.status === 'succeeded') {
      payment.status = 'succeeded';
      const months = MONTHS_MAP[payment.planCode];
      await this.integrationsService.extendSubscription(payment.userId, months);
      const subscription = this.db.subscriptions.find((item) => item.userId === payment.userId);
      if (subscription) {
        const base =
          subscription.expiresAt && new Date(subscription.expiresAt).getTime() > Date.now()
            ? new Date(subscription.expiresAt).getTime()
            : Date.now();
        const next = new Date(base);
        next.setMonth(next.getMonth() + months);
        subscription.expiresAt = next.toISOString();
        subscription.status = 'active';
      }
    } else if (payload?.status === 'failed') {
      payment.status = 'failed';
      const subscription = this.db.subscriptions.find((item) => item.userId === payment.userId);
      if (subscription) subscription.status = 'payment_failed';
    }
  }
}
