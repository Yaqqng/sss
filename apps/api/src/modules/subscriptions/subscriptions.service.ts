import { Injectable } from '@nestjs/common';
import { DbService } from '../../common/db.service';
import { IntegrationsService } from '../integrations/integrations.service';
import { QueueService } from '../queue/queue.service';

@Injectable()
export class SubscriptionsService {
  constructor(
    private readonly db: DbService,
    private readonly integrationsService: IntegrationsService,
    private readonly queueService: QueueService,
  ) {}

  private getDaysLeft(expiresAt: string) {
    const diff = new Date(expiresAt).getTime() - Date.now();
    return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
  }

  private getWarning(daysLeft: number) {
    if (daysLeft <= 1) return 'Подписка закончится через 1 день';
    if (daysLeft <= 3) return 'Подписка закончится через 3 дня';
    if (daysLeft <= 7) return 'Подписка закончится через 7 дней';
    return null;
  }

  private resolveUserId(userId?: string) {
    return userId ?? this.db.users[0]?.id ?? 'demo-user-id';
  }

  async getCurrent(userId?: string) {
    const resolvedUserId = this.resolveUserId(userId);
    const data = await this.integrationsService.getSubscriptionSnapshot(resolvedUserId);
    const local = this.db.subscriptions.find((item) => item.userId === resolvedUserId);
    if (local) {
      local.expiresAt = data.expiresAt;
      local.subscriptionUrl = data.subscriptionUrl;
      local.servers = data.servers;
      local.lastSyncedAt = new Date().toISOString();
      local.status = this.getDaysLeft(data.expiresAt) > 0 ? 'active' : 'expired';
    }
    const daysLeft = this.getDaysLeft(data.expiresAt);

    return {
      status: local?.status ?? 'active',
      expiresAt: data.expiresAt,
      daysLeft,
      warning: this.getWarning(daysLeft),
      subscriptionUrl: data.subscriptionUrl,
      servers: data.servers,
    };
  }

  async refresh(userId?: string) {
    const resolvedUserId = this.resolveUserId(userId);
    await this.queueService.enqueue({
      queue: 'subscription_sync',
      payload: { userId: resolvedUserId },
      attempts: 6,
      backoffMs: 10_000,
    });
    return { message: 'Subscription sync queued' };
  }
}
