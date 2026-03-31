import { Injectable } from '@nestjs/common';

@Injectable()
export class IntegrationsService {
  private readonly remnawaveApiUrl = process.env.REMNAWAVE_API_URL ?? '';
  private readonly remnawaveApiKey = process.env.REMNAWAVE_API_KEY ?? '';

  private isConfigured() {
    return Boolean(this.remnawaveApiUrl && this.remnawaveApiKey);
  }

  async getSubscriptionSnapshot(userId: string) {
    // Replace with real Remnawave API call.
    return {
      userId,
      subscriptionUrl: `https://sub.svc-eclipse.tech/${userId}-token`,
      expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30).toISOString(),
      servers: [
        { countryCode: 'NL', countryName: 'Netherlands' },
        { countryCode: 'DE', countryName: 'Germany' },
      ],
      configured: this.isConfigured(),
    };
  }

  async extendSubscription(userId: string, months: number) {
    return {
      userId,
      months,
      action: 'extend',
      configured: this.isConfigured(),
    };
  }

  async syncUser(userId: string) {
    return {
      userId,
      provider: 'remnawave',
      action: 'sync',
      configured: this.isConfigured(),
    };
  }

  async disableUserSubscription(userId: string) {
    return {
      userId,
      provider: 'remnawave',
      action: 'disable',
      configured: this.isConfigured(),
    };
  }
}
