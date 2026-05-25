import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateSubscriptionDto } from './dto/create-subscription.dto';
import { UpdateSubscriptionDto } from './dto/update-subscription.dto';
import { calculateNextBillingDate } from './utils/billing-helper';
import { JobsService } from '../jobs/jobs.service';

@Injectable()
export class SubscriptionsService {
  constructor(
    private prisma: PrismaService,
    private jobsService: JobsService,
  ) {}

  async create(userId: string, createDto: CreateSubscriptionDto) {
    return this.prisma.$transaction(async (tx) => {
      const subscription = await tx.subscription.create({
        data: {
          userId,
          name: createDto.name,
          description: createDto.description,
          category: createDto.category,
          logoUrl: createDto.logoUrl,
          billingCycle: createDto.billingCycle,
          price: createDto.price,
          currency: createDto.currency || 'INR',
          status: createDto.status || 'ACTIVE',
          paymentMethodId: createDto.paymentMethodId,
          nextBillingDate: new Date(createDto.nextBillingDate),
          trialEndDate: createDto.trialEndDate ? new Date(createDto.trialEndDate) : null,
          autoRenew: createDto.autoRenew !== undefined ? createDto.autoRenew : true,
        },
      });

      // Log subscription creation
      await tx.subscriptionLog.create({
        data: {
          subscriptionId: subscription.id,
          eventType: 'CREATE',
          newValue: JSON.parse(JSON.stringify(subscription)),
        },
      });

      return subscription;
    }).then((subscription) => {
      this.jobsService.scheduleRenewalReminder(
        subscription.id,
        userId,
        new Date(createDto.nextBillingDate),
      );
      return subscription;
    });
  }

  async findAll(userId: string) {
    return this.prisma.subscription.findMany({
      where: { userId },
      orderBy: { nextBillingDate: 'asc' },
    });
  }

  async findOne(userId: string, id: string) {
    const subscription = await this.prisma.subscription.findUnique({
      where: { id },
      include: {
        logs: {
          orderBy: { createdAt: 'desc' },
          take: 10,
        },
      },
    });

    if (!subscription) {
      throw new NotFoundException('Subscription not found');
    }

    if (subscription.userId !== userId) {
      throw new ForbiddenException('You do not have permission to access this subscription');
    }

    return subscription;
  }

  async update(userId: string, id: string, updateDto: UpdateSubscriptionDto) {
    const existing = await this.findOne(userId, id);

    return this.prisma.$transaction(async (tx) => {
      const updatedData: any = { ...updateDto };

      // Convert date strings to Date objects if updated
      if (updateDto.nextBillingDate) {
        updatedData.nextBillingDate = new Date(updateDto.nextBillingDate);
      }
      if (updateDto.trialEndDate) {
        updatedData.trialEndDate = new Date(updateDto.trialEndDate);
      }

      // Automatically recalculate next billing date if cycle changes
      if (updateDto.billingCycle && updateDto.billingCycle !== existing.billingCycle && !updateDto.nextBillingDate) {
        updatedData.nextBillingDate = calculateNextBillingDate(existing.nextBillingDate, updateDto.billingCycle);
      }

      const updated = await tx.subscription.update({
        where: { id },
        data: updatedData,
      });

      // Log change history
      await tx.subscriptionLog.create({
        data: {
          subscriptionId: id,
          eventType: 'UPDATE',
          oldValue: JSON.parse(JSON.stringify(existing)),
          newValue: JSON.parse(JSON.stringify(updated)),
        },
      });

      return updated;
    });
  }

  async remove(userId: string, id: string) {
    const existing = await this.findOne(userId, id);

    await this.prisma.subscription.delete({
      where: { id },
    });

    return { success: true, message: 'Subscription successfully deleted' };
  }

  async pause(userId: string, id: string) {
    const existing = await this.findOne(userId, id);

    if (existing.status === 'PAUSED') {
      return existing;
    }

    return this.prisma.$transaction(async (tx) => {
      const updated = await tx.subscription.update({
        where: { id },
        data: { status: 'PAUSED' },
      });

      await tx.subscriptionLog.create({
        data: {
          subscriptionId: id,
          eventType: 'STATUS_CHANGED',
          oldValue: { status: existing.status },
          newValue: { status: 'PAUSED' },
        },
      });

      return updated;
    });
  }

  async cancel(userId: string, id: string) {
    const existing = await this.findOne(userId, id);

    if (existing.status === 'CANCELED') {
      return existing;
    }

    return this.prisma.$transaction(async (tx) => {
      const updated = await tx.subscription.update({
        where: { id },
        data: { status: 'CANCELED' },
      });

      await tx.subscriptionLog.create({
        data: {
          subscriptionId: id,
          eventType: 'STATUS_CHANGED',
          oldValue: { status: existing.status },
          newValue: { status: 'CANCELED' },
        },
      });

      return updated;
    });
  }
}
