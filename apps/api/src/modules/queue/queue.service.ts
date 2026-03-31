import { Injectable, Logger } from '@nestjs/common';

type QueueJob = {
  queue: 'payment_webhook' | 'integration_retry' | 'subscription_sync';
  payload: unknown;
  attempts?: number;
  backoffMs?: number;
};

@Injectable()
export class QueueService {
  private readonly logger = new Logger(QueueService.name);

  async enqueue(job: QueueJob) {
    // BullMQ/Redis integration point.
    this.logger.log(`Enqueued to ${job.queue}`);
    return { accepted: true, ...job };
  }

  async runWithRetry<T>(fn: () => Promise<T>, attempts = 5, backoffMs = 1000): Promise<T> {
    let lastError: unknown;
    for (let index = 0; index < attempts; index += 1) {
      try {
        return await fn();
      } catch (error) {
        lastError = error;
        const delay = backoffMs * Math.pow(2, index);
        await new Promise((resolve) => setTimeout(resolve, delay));
      }
    }
    throw lastError;
  }
}
