export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  authProvider: 'EMAIL' | 'GOOGLE';
  isVerified: boolean;
  createdAt: string;
}

export interface Session {
  id: string;
  userId: string;
  refreshToken: string;
  expiresAt: string;
  createdAt: string;
}

export type BillingCycle = 'WEEKLY' | 'MONTHLY' | 'QUARTERLY' | 'YEARLY';
export type SubscriptionStatus = 'ACTIVE' | 'PAUSED' | 'CANCELED' | 'EXPIRED';

export interface Subscription {
  id: string;
  userId: string;
  name: string;
  description?: string;
  category?: string;
  logoUrl?: string;
  billingCycle: BillingCycle;
  price: number;
  currency: string;
  status: SubscriptionStatus;
  paymentMethodId?: string;
  nextBillingDate: string;
  lastBilledDate?: string;
  trialEndDate?: string;
  autoRenew: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface PaymentMethod {
  id: string;
  userId: string;
  provider: string;
  methodType: string;
  lastFourDigits?: string;
  expiryMonth?: number;
  expiryYear?: number;
  isDefault: boolean;
  createdAt: string;
}

export type NotificationType =
  | 'RENEWAL_REMINDER'
  | 'FAILED_PAYMENT'
  | 'PRICE_INCREASE'
  | 'TRIAL_ENDING';

export type DeliveryChannel = 'EMAIL' | 'SMS' | 'PUSH' | 'IN_APP';

export interface Notification {
  id: string;
  userId: string;
  subscriptionId?: string;
  type: NotificationType;
  title: string;
  message: string;
  deliveryChannel: DeliveryChannel;
  status: string;
  scheduledAt?: string;
  sentAt?: string;
  readAt?: string;
  createdAt: string;
}

export interface UserSettings {
  id: string;
  userId: string;
  emailNotifications: boolean;
  pushNotifications: boolean;
  reminderDaysBefore: number;
  currency: string;
  timezone: string;
  theme: 'LIGHT' | 'DARK';
  createdAt: string;
}
