import { Module } from '@nestjs/common';
import { PaymentsController } from './payments.controller';
import { PaymentsService } from './payments.service';
import { QueueModule } from '../queue/queue.module';
import { PlategaService } from './platega.service';
import { IntegrationsModule } from '../integrations/integrations.module';

@Module({
  imports: [QueueModule, IntegrationsModule],
  controllers: [PaymentsController],
  providers: [PaymentsService, PlategaService],
  exports: [PaymentsService],
})
export class PaymentsModule {}
