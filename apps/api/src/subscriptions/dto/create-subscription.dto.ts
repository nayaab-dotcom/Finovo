import {
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Min,
  IsBoolean,
  IsDateString,
} from 'class-validator';
import { BillingCycle, SubscriptionStatus } from '@subtrack/types';

export class CreateSubscriptionDto {
  @IsString()
  @IsNotEmpty({ message: 'Subscription name is required' })
  name: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsString()
  @IsOptional()
  category?: string;

  @IsString()
  @IsOptional()
  logoUrl?: string;

  @IsEnum(['WEEKLY', 'MONTHLY', 'QUARTERLY', 'YEARLY'], {
    message: 'Billing cycle must be WEEKLY, MONTHLY, QUARTERLY, or YEARLY',
  })
  billingCycle: BillingCycle;

  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0, { message: 'Price must be a positive number' })
  price: number;

  @IsString()
  @IsOptional()
  currency?: string;

  @IsEnum(['ACTIVE', 'PAUSED', 'CANCELED', 'EXPIRED'], {
    message: 'Status must be ACTIVE, PAUSED, CANCELED, or EXPIRED',
  })
  @IsOptional()
  status?: SubscriptionStatus;

  @IsString()
  @IsOptional()
  paymentMethodId?: string;

  @IsDateString({}, { message: 'Next billing date must be a valid ISO string' })
  nextBillingDate: string;

  @IsDateString({}, { message: 'Trial end date must be a valid ISO string' })
  @IsOptional()
  trialEndDate?: string;

  @IsBoolean()
  @IsOptional()
  autoRenew?: boolean;
}
