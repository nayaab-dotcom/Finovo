import { useQuery } from '@tanstack/react-query';
import api from '@/lib/api';

interface Subscription {
  id: string;
  name: string;
  description?: string;
  category?: string;
  logoUrl?: string;
  billingCycle: 'WEEKLY' | 'MONTHLY' | 'QUARTERLY' | 'YEARLY';
  price: number;
  currency: string;
  status: 'ACTIVE' | 'PAUSED' | 'CANCELED' | 'EXPIRED';
  nextBillingDate: string;
  lastBilledDate?: string;
  trialEndDate?: string;
  autoRenew: boolean;
  createdAt: string;
  updatedAt: string;
}

interface DashboardStats {
  monthlySpend: number;
  yearlyProjection: number;
  activeCount: number;
  upcomingRenewals: Subscription[];
  categoryBreakdown: { name: string; value: number; color: string }[];
  monthlyTrend: { month: string; spend: number }[];
}

const CATEGORY_COLORS: Record<string, string> = {
  Entertainment: '#E50914',
  'Cloud Storage': '#4285F4',
  Music: '#1DB954',
  'E-commerce': '#FF9900',
  Productivity: '#8B5CF6',
  Education: '#F59E0B',
  Health: '#10B981',
  Finance: '#06B6D4',
  Other: '#64748B',
};

const MONTH_NAMES = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

function normalizeToMonthly(price: number, cycle: string): number {
  switch (cycle) {
    case 'WEEKLY':
      return price * 4.33;
    case 'MONTHLY':
      return price;
    case 'QUARTERLY':
      return price / 3;
    case 'YEARLY':
      return price / 12;
    default:
      return price;
  }
}

function getCategoryColor(category: string | undefined | null): string {
  if (!category) return CATEGORY_COLORS.Other;
  return CATEGORY_COLORS[category] || CATEGORY_COLORS.Other;
}

export function useDashboard() {
  return useQuery<DashboardStats>({
    queryKey: ['dashboard'],
    queryFn: async () => {
      const { data: response } = await api.get('/subscriptions');
      const subscriptions: Subscription[] = response.data || [];

      const activeSubs = subscriptions.filter((s) => s.status === 'ACTIVE');

      const monthlySpend = activeSubs.reduce(
        (acc, sub) => acc + normalizeToMonthly(sub.price, sub.billingCycle),
        0,
      );
      const yearlyProjection = monthlySpend * 12;
      const activeCount = activeSubs.length;

      const now = new Date();
      const thirtyDaysLater = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);
      const upcomingRenewals = activeSubs
        .filter((s) => {
          const nextDate = new Date(s.nextBillingDate);
          return nextDate >= now && nextDate <= thirtyDaysLater;
        })
        .sort(
          (a, b) =>
            new Date(a.nextBillingDate).getTime() -
            new Date(b.nextBillingDate).getTime(),
        );

      const categoryMap: Record<string, number> = {};
      activeSubs.forEach((sub) => {
        const cat = sub.category || 'Other';
        categoryMap[cat] =
          (categoryMap[cat] || 0) + normalizeToMonthly(sub.price, sub.billingCycle);
      });
      const categoryBreakdown = Object.entries(categoryMap)
        .map(([name, value]) => ({ name, value: Math.round(value * 100) / 100, color: getCategoryColor(name) }))
        .sort((a, b) => b.value - a.value);

      const currentMonthIndex = now.getMonth();
      const monthlyTrend = Array.from({ length: 12 }, (_, i) => {
        const monthIndex = (currentMonthIndex - 11 + i + 12) % 12;
        return {
          month: MONTH_NAMES[monthIndex],
          spend: i < 11 ? 0 : Math.round(monthlySpend * 100) / 100,
        };
      });

      return {
        monthlySpend: Math.round(monthlySpend * 100) / 100,
        yearlyProjection: Math.round(yearlyProjection * 100) / 100,
        activeCount,
        upcomingRenewals,
        categoryBreakdown,
        monthlyTrend,
      };
    },
    refetchOnWindowFocus: false,
    staleTime: 60_000,
  });
}
