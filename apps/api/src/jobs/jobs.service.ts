import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Queue } from 'bullmq';

const REMINDER_QUEUE = 'renewal-reminders';

@Injectable()
export class JobsService implements OnModuleDestroy {
  private reminderQueue: Queue;

  constructor(private configService: ConfigService) {
    const redisUrl = this.configService.get<string>('REDIS_URL') || 'redis://localhost:6379';
    this.reminderQueue = new Queue(REMINDER_QUEUE, { connection: { url: redisUrl } });
  }

  async scheduleRenewalReminder(subscriptionId: string, userId: string, nextBillingDate: Date) {
    const sevenDaysBefore = new Date(nextBillingDate.getTime() - 7 * 24 * 60 * 60 * 1000);
    const threeDaysBefore = new Date(nextBillingDate.getTime() - 3 * 24 * 60 * 60 * 1000);
    const sameDay = new Date(nextBillingDate.getTime());

    const jobData = { subscriptionId, userId, nextBillingDate };

    await Promise.all([
      this.reminderQueue.add('reminder-7d', jobData, { delay: Math.max(0, sevenDaysBefore.getTime() - Date.now()) }),
      this.reminderQueue.add('reminder-3d', jobData, { delay: Math.max(0, threeDaysBefore.getTime() - Date.now()) }),
      this.reminderQueue.add('reminder-sameday', jobData, { delay: Math.max(0, sameDay.getTime() - Date.now()) }),
    ]);
  }

  async onModuleDestroy() {
    await this.reminderQueue.close();
  }
}
