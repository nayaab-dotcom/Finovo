'use client';

import { CreditCard, TrendingUp, Activity } from 'lucide-react';
import { useDashboard } from '@/lib/hooks/use-dashboard';
import StatsCard from '@/components/dashboard/stats-card';
import UpcomingRenewals from '@/components/dashboard/upcoming-renewals';
import CategoryChart from '@/components/dashboard/category-chart';
import MonthlyTrendChart from '@/components/dashboard/monthly-trend-chart';
import { SkeletonCard, SkeletonRenewals, SkeletonChart } from '@/components/dashboard/skeleton-card';

export default function DashboardPage() {
  const { data, isLoading, isError, error } = useDashboard();

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <div className="p-4 rounded-xl bg-red-950/20 border border-red-800/40">
          <p className="text-sm font-semibold text-red-400">
            Failed to load dashboard: {(error as any)?.message || 'Unknown error'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-extrabold text-white">Dashboard</h1>
        <p className="text-xs text-slate-500 font-medium mt-1">
          Overview of your subscription spending
        </p>
      </div>

      {/* Stats cards row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {isLoading ? (
          <>
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </>
        ) : (
          <>
            <StatsCard
              title="Monthly Spend"
              value={`₹${data!.monthlySpend.toLocaleString('en-IN')}`}
              icon={CreditCard}
              gradient="bg-gradient-to-br from-brand-500/20 to-brand-600/20 border border-brand-500/20"
            />
            <StatsCard
              title="Yearly Projection"
              value={`₹${data!.yearlyProjection.toLocaleString('en-IN')}`}
              subtitle="Based on current subscriptions"
              icon={TrendingUp}
              gradient="bg-gradient-to-br from-indigo-500/20 to-indigo-600/20 border border-indigo-500/20"
            />
            <StatsCard
              title="Active Subscriptions"
              value={`${data!.activeCount}`}
              subtitle="All active services"
              icon={Activity}
              gradient="bg-gradient-to-br from-violet-500/20 to-violet-600/20 border border-violet-500/20"
            />
          </>
        )}
      </div>

      {/* Renewals + Category chart row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {isLoading ? (
          <>
            <SkeletonRenewals />
            <SkeletonChart />
          </>
        ) : (
          <>
            <UpcomingRenewals renewals={data!.upcomingRenewals} />
            <CategoryChart data={data!.categoryBreakdown} />
          </>
        )}
      </div>

      {/* Monthly trend chart */}
      {isLoading ? (
        <SkeletonChart />
      ) : (
        <MonthlyTrendChart data={data!.monthlyTrend} />
      )}
    </div>
  );
}
