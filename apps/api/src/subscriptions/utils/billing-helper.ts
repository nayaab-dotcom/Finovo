import { BillingCycle } from '@subtrack/types';

/**
 * Automatically computes the next billing date given an initial start date and active cycle type
 */
export function calculateNextBillingDate(startDate: Date | string, cycle: BillingCycle): Date {
  const date = new Date(startDate);
  if (isNaN(date.getTime())) {
    throw new Error('Invalid start date provided for billing computation');
  }

  switch (cycle) {
    case 'WEEKLY':
      date.setDate(date.getDate() + 7);
      break;
    case 'MONTHLY':
      date.setMonth(date.getMonth() + 1);
      break;
    case 'QUARTERLY':
      date.setMonth(date.getMonth() + 3);
      break;
    case 'YEARLY':
      date.setFullYear(date.getFullYear() + 1);
      break;
    default:
      // Fallback default monthly advance
      date.setMonth(date.getMonth() + 1);
  }
  return date;
}
