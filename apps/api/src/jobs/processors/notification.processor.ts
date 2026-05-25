import { Worker, Job } from 'bullmq';
import { PrismaClient } from '@prisma/client';

const REMINDER_LABELS: Record<string, string> = {
  'reminder-7d': 'in 7 days',
  'reminder-3d': 'in 3 days',
  'reminder-sameday': 'today',
};

const REMINDER_TITLES: Record<string, string> = {
  'reminder-7d': 'Renewal coming up in 7 days',
  'reminder-3d': 'Renewal coming up in 3 days',
  'reminder-sameday': 'Renewal is today',
};

export function startNotificationWorker(redisUrl: string, prisma: PrismaClient) {
  const worker = new Worker(
    'renewal-reminders',
    async (job: Job) => {
      const { subscriptionId, userId } = job.data;

      const label = REMINDER_LABELS[job.name] || '';
      const title = REMINDER_TITLES[job.name] || 'Renewal reminder';

      // Idempotency check — skip if already sent
      const existing = await prisma.notification.findFirst({
        where: {
          userId,
          subscriptionId,
          type: 'RENEWAL_REMINDER',
          title,
          deliveryChannel: 'IN_APP',
        },
      });
      if (existing) {
        return { skipped: true, reason: 'duplicate' };
      }

      // Fetch subscription details
      const subscription = await prisma.subscription.findUnique({
        where: { id: subscriptionId },
        select: { name: true, price: true, currency: true, nextBillingDate: true },
      });

      const subName = subscription?.name || 'Unknown';
      const price = subscription?.price?.toString() || '?';
      const currency = subscription?.currency || 'INR';
      const message = `${subName} — ${currency}${price} renews ${label}`;

      // Create in-app notification
      await prisma.notification.create({
        data: {
          userId,
          subscriptionId,
          type: 'RENEWAL_REMINDER',
          title,
          message,
          deliveryChannel: 'IN_APP',
          status: 'SENT',
          sentAt: new Date(),
        },
      });

      // Send email notification
      try {
        const { Resend } = require('resend');
        const resendApiKey = process.env.RESEND_API_KEY;
        if (resendApiKey) {
          const resend = new Resend(resendApiKey);

          const user = await prisma.user.findUnique({
            where: { id: userId },
            select: { email: true, name: true },
          });

          if (user?.email) {
            await resend.emails.send({
              from: 'SubTrack <noreply@subtrack.app>',
              to: user.email,
              subject: title,
              html: `
                <div style="font-family: sans-serif; max-width: 480px; margin: 0 auto;">
                  <h2 style="color: #0284c7;">${title}</h2>
                  <p>Hi ${user.name || 'there'},</p>
                  <p>This is a reminder that your <strong>${subName}</strong> subscription renews ${label}.</p>
                  <div style="background: #f8fafc; border-radius: 8px; padding: 16px; margin: 16px 0;">
                    <p style="margin: 0; font-size: 14px; color: #475569;">Amount</p>
                    <p style="margin: 4px 0 0; font-size: 20px; font-weight: 700;">${currency} ${price}</p>
                  </div>
                  <p style="color: #64748b; font-size: 13px;">
                    Login to SubTrack to manage your subscriptions.
                  </p>
                </div>
              `,
            });

            // Create email notification record
            await prisma.notification.create({
              data: {
                userId,
                subscriptionId,
                type: 'RENEWAL_REMINDER',
                title,
                message: `${subName} — ${currency}${price} renews ${label}`,
                deliveryChannel: 'EMAIL',
                status: 'SENT',
                sentAt: new Date(),
              },
            });
          }
        }
      } catch (err) {
        console.error(`[Worker] Email send failed for ${subscriptionId}:`, err);
      }

      return { processed: true, subscriptionId, jobName: job.name };
    },
    {
      connection: { url: redisUrl },
      settings: {
        backoffStrategy: (attemptsMade: number) => Math.min(attemptsMade * 30_000, 300_000),
      },
    },
  );

  worker.on('completed', (job) => {
    console.log(`[Worker] Job ${job.id} completed`);
  });

  worker.on('failed', (job, err) => {
    console.error(`[Worker] Job ${job?.id} failed after ${job?.attemptsMade} attempts:`, err.message);
  });

  return worker;
}
