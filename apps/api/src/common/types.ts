export type UserStatus = 'active' | 'blocked';

export type SubscriptionStatus =
  | 'active'
  | 'expired'
  | 'disabled'
  | 'pending_payment'
  | 'payment_failed';

export type PaymentStatus = 'created' | 'pending' | 'succeeded' | 'failed' | 'cancelled';

export type AdminRole = 'superadmin' | 'support';
