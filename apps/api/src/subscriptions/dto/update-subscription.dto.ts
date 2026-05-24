import {
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  Min,
  IsBoolean,
  IsDateString,
} from 'class-validator';
import { BillingCycle, SubscriptionStatus } from '@subtrack/types';

export class UpdateSubscriptionDto {
  @IsString()
  @IsOptional()
  name?: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsString()
  @IsOptional()
  category?: string;

  @IsString()
  @IsOptional()
  logoUrl?: string;

  @IsEnum(['WEEKLY', 'MONTHLY', 'QUARTERLY', 'YEARLY'])
  @IsOptional()
  billingCycle?: BillingCycle;

  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  @IsOptional()
  price?: number;

  @IsString()
  @IsOptional()
  currency?: string;

  @IsEnum(['ACTIVE', 'PAUSED', 'CANCELED', 'EXPIRED'])
  @IsOptional()
  status?: SubscriptionStatus;

  @IsString()
  @IsOptional()
  paymentMethodId?: string;

  @IsDateString()
  @IsOptional()
  nextBillingDate?: string;

  @IsDateString()
  @IsOptional()
  trialEndDate?: string;

  @IsBoolean()
  @IsOptional()
  autoRenew?: boolean;
}
