'use client';

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

interface TrendItem {
  month: string;
  spend: number;
}

interface MonthlyTrendChartProps {
  data: TrendItem[];
}

function CustomTooltip({ active, payload, label }: any) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 shadow-xl">
        <p className="text-xs font-bold text-slate-400">{label}</p>
        <p className="text-sm font-extrabold text-brand-400">
          ₹{payload[0].value.toLocaleString('en-IN')}
        </p>
      </div>
    );
  }
  return null;
}

export default function MonthlyTrendChart({ data }: MonthlyTrendChartProps) {
  const hasData = data.some((d) => d.spend > 0);

  if (!hasData) {
    return (
      <div className="bg-slate-950/60 border border-slate-800/80 rounded-2xl p-6">
        <h3 className="text-sm font-bold text-white mb-1">Monthly Spending Trend</h3>
        <p className="text-[10px] text-slate-500 font-medium mb-4">12-month view</p>
        <div className="flex items-center justify-center h-[200px]">
          <p className="text-slate-500 text-sm">Add subscriptions to see trends</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-950/60 border border-slate-800/80 rounded-2xl p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-bold text-white">Monthly Spending Trend</h3>
          <p className="text-[10px] text-slate-500 font-medium">12-month view</p>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
          <XAxis
            dataKey="month"
            tick={{ fill: '#64748b', fontSize: 10 }}
            axisLine={{ stroke: '#1e293b' }}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: '#64748b', fontSize: 10 }}
            axisLine={{ stroke: '#1e293b' }}
            tickLine={false}
            tickFormatter={(val) => `₹${val}`}
          />
          <Tooltip content={<CustomTooltip />} />
          <Line
            type="monotone"
            dataKey="spend"
            stroke="#0284c7"
            strokeWidth={2}
            dot={{ fill: '#0284c7', strokeWidth: 2, r: 4 }}
            activeDot={{ r: 6, fill: '#0284c7' }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
