'use client';

interface Renewal {
  id: string;
  name: string;
  price: number;
  currency: string;
  category?: string;
  nextBillingDate: string;
  billingCycle: string;
}

interface UpcomingRenewalsProps {
  renewals: Renewal[];
}

function getDaysUntil(dateStr: string): number {
  const now = new Date();
  const target = new Date(dateStr);
  const diff = target.getTime() - now.getTime();
  return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
}

function formatCurrency(price: number, currency: string): string {
  const symbol = currency === 'INR' ? '\u20B9' : '$';
  return `${symbol}${price}`;
}

const categoryColors: Record<string, string> = {
  Entertainment: '#E50914',
  'Cloud Storage': '#4285F4',
  Music: '#1DB954',
  'E-commerce': '#FF9900',
  Productivity: '#8B5CF6',
  Education: '#F59E0B',
  Health: '#10B981',
  Finance: '#06B6D4',
};

function getCategoryColor(category?: string): string {
  return (category && categoryColors[category]) || '#64748B';
}

export default function UpcomingRenewals({ renewals }: UpcomingRenewalsProps) {
  if (renewals.length === 0) {
    return (
      <div className="bg-slate-950/60 border border-slate-800/80 rounded-2xl p-6">
        <h3 className="text-sm font-bold text-white mb-1">Upcoming Renewals</h3>
        <p className="text-[10px] text-slate-500 font-medium mb-4">Next 30 days</p>
        <div className="text-center py-8">
          <p className="text-slate-500 text-sm">No renewals due in the next 30 days</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-950/60 border border-slate-800/80 rounded-2xl p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-bold text-white">Upcoming Renewals</h3>
          <p className="text-[10px] text-slate-500 font-medium">Next 30 days</p>
        </div>
        <span className="text-[10px] font-bold text-brand-400 bg-brand-500/10 px-2.5 py-1 rounded-lg">
          {renewals.length} renewing
        </span>
      </div>

      <div className="space-y-3">
        {renewals.map((renewal) => {
          const days = getDaysUntil(renewal.nextBillingDate);
          return (
            <div
              key={renewal.id}
              className="flex items-center justify-between bg-slate-900/50 border border-slate-900/80 rounded-xl p-3.5 hover:border-slate-800 transition-all"
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-white text-xs"
                  style={{ backgroundColor: getCategoryColor(renewal.category) }}
                >
                  {renewal.name.charAt(0)}
                </div>
                <div>
                  <div className="font-bold text-xs text-white">{renewal.name}</div>
                  <div className="text-[10px] text-slate-500 mt-0.5 flex items-center gap-2">
                    {renewal.category && (
                      <span>{renewal.category}</span>
                    )}
                    {renewal.category && <span>•</span>}
                    <span>{renewal.billingCycle}</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-bold text-xs text-white">
                  {formatCurrency(renewal.price, renewal.currency)}
                </div>
                <div
                  className={`text-[9px] mt-0.5 font-semibold ${
                    days <= 3 ? 'text-red-400' : 'text-slate-400'
                  }`}
                >
                  {days === 0
                    ? 'Today!'
                    : days === 1
                      ? 'Tomorrow'
                      : `${days} days`}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
