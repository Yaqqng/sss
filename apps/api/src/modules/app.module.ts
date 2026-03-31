import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { SubscriptionsModule } from './subscriptions/subscriptions.module';
import { PaymentsModule } from './payments/payments.module';
import { AdminModule } from './admin/admin.module';
import { IntegrationsModule } from './integrations/integrations.module';
import { QueueModule } from './queue/queue.module';
import { AuditModule } from './audit/audit.module';
import { DbModule } from '../common/db.module';

@Module({
  imports: [
    DbModule,
    AuthModule,
    UsersModule,
    SubscriptionsModule,
    PaymentsModule,
    AdminModule,
    IntegrationsModule,
    QueueModule,
    AuditModule,
  ],
})
export class AppModule {}
