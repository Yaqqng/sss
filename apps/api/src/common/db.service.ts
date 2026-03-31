import { Injectable } from '@nestjs/common';
import crypto from 'node:crypto';
import { PaymentStatus, SubscriptionStatus, UserStatus } from './types';

export type UserEntity = {
  id: string;
  username: string;
  email: string;
  passwordHash: string;
  status: UserStatus;
  failedLoginAttempts: number;
  captchaRequired: boolean;
};

export type SubscriptionEntity = {
  id: string;
  userId: string;
  status: SubscriptionStatus;
  expiresAt: string | null;
  subscriptionUrl: string | null;
  servers: Array<{ countryCode: string; countryName: string }>;
  lastSyncedAt: string | null;
};

export type PaymentEntity = {
  id: string;
  userId: string;
  planCode: 'm1' | 'm3' | 'm6' | 'm12';
  amountRub: number;
  status: PaymentStatus;
  paymentUrl: string;
  createdAt: string;
};

@Injectable()
export class DbService {
  users: UserEntity[] = [];
  subscriptions: SubscriptionEntity[] = [];
  payments: PaymentEntity[] = [];
  passwordResetTokens: Array<{ userId: string; tokenHash: string; expiresAt: string }> = [];
  webhookEvents = new Set<string>();
  auditLogs: Array<{ actor: string; action: string; targetType: string; targetId: string; at: string }> =
    [];

  createUser(input: { username: string; email: string; passwordHash: string }) {
    const user: UserEntity = {
      id: crypto.randomUUID(),
      username: input.username,
      email: input.email,
      passwordHash: input.passwordHash,
      status: 'active',
      failedLoginAttempts: 0,
      captchaRequired: false,
    };
    this.users.push(user);
    this.subscriptions.push({
      id: crypto.randomUUID(),
      userId: user.id,
      status: 'expired',
      expiresAt: null,
      subscriptionUrl: null,
      servers: [],
      lastSyncedAt: null,
    });
    return user;
  }
}
