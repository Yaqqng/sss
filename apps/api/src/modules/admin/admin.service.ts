import { Injectable } from '@nestjs/common';
import { AuditService } from '../audit/audit.service';
import { IntegrationsService } from '../integrations/integrations.service';
import { DbService } from '../../common/db.service';

@Injectable()
export class AdminService {
  constructor(
    private readonly auditService: AuditService,
    private readonly integrationsService: IntegrationsService,
    private readonly db: DbService,
  ) {}

  async listUsers(search: string) {
    const query = search.toLowerCase().trim();
    const items = this.db.users
      .filter(
        (user) =>
          !query || user.username.toLowerCase().includes(query) || user.email.toLowerCase().includes(query),
      )
      .map((user) => ({
        id: user.id,
        username: user.username,
        email: user.email,
        status: user.status,
        subscription:
          this.db.subscriptions.find((subscription) => subscription.userId === user.id)?.status ?? 'expired',
      }));
    return { search, items };
  }

  async getUserPayments(userId: string) {
    return { userId, items: this.db.payments.filter((payment) => payment.userId === userId) };
  }

  async updateSubscriptionUrl(subscriptionId: string, subscriptionUrl: string) {
    const subscription = this.db.subscriptions.find((item) => item.id === subscriptionId);
    if (subscription) subscription.subscriptionUrl = subscriptionUrl;
    await this.auditService.logAdminAction({
      adminUserId: 'admin-demo-id',
      action: 'subscription_url_updated',
      targetType: 'subscription',
      targetId: subscriptionId,
      afterData: { subscriptionUrl },
    });
    return { subscriptionId, subscriptionUrl, updated: true };
  }

  async disableSubscription(subscriptionId: string) {
    const subscription = this.db.subscriptions.find((item) => item.id === subscriptionId);
    if (subscription) subscription.status = 'disabled';
    await this.auditService.logAdminAction({
      adminUserId: 'admin-demo-id',
      action: 'subscription_disabled',
      targetType: 'subscription',
      targetId: subscriptionId,
    });
    return { subscriptionId, disabled: true };
  }

  async syncSubscription(subscriptionId: string) {
    const subscription = this.db.subscriptions.find((item) => item.id === subscriptionId);
    if (subscription) {
      const snapshot = await this.integrationsService.getSubscriptionSnapshot(subscription.userId);
      subscription.expiresAt = snapshot.expiresAt;
      subscription.subscriptionUrl = snapshot.subscriptionUrl;
      subscription.servers = snapshot.servers;
      subscription.lastSyncedAt = new Date().toISOString();
      subscription.status = 'active';
    }
    await this.auditService.logAdminAction({
      adminUserId: 'admin-demo-id',
      action: 'subscription_sync_manual',
      targetType: 'subscription',
      targetId: subscriptionId,
    });
    return { subscriptionId, queued: true };
  }

  async getAuditLogs() {
    return this.db.auditLogs;
  }
}
