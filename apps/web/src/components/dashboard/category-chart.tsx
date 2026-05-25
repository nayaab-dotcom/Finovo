'use client';

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';

interface CategoryItem {
  name: string;
  value: number;
  color: string;
}

interface CategoryChartProps {
  data: CategoryItem[];
}

function CustomTooltip({ active, payload }: any) {
  if (active && payload && payload.length) {
    const item = payload[0].payload;
    return (
      <div className="bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 shadow-xl">
        <p className="text-xs font-bold text-white">{item.name}</p>
        <p className="text-sm font-extrabold text-brand-400">
          ₹{item.value.toLocaleString('en-IN')}
        </p>
      </div>
    );
  }
  return null;
}

export default function CategoryChart({ data }: CategoryChartProps) {
  if (data.length === 0) {
    return (
      <div className="bg-slate-950/60 border border-slate-800/80 rounded-2xl p-6">
        <h3 className="text-sm font-bold text-white mb-1">Spending by Category</h3>
        <p className="text-[10px] text-slate-500 font-medium mb-4">Monthly breakdown</p>
        <div className="flex items-center justify-center h-[200px]">
          <p className="text-slate-500 text-sm">No data yet</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-950/60 border border-slate-800/80 rounded-2xl p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-bold text-white">Spending by Category</h3>
          <p className="text-[10px] text-slate-500 font-medium">Monthly breakdown</p>
        </div>
      </div>

      <div className="flex items-center gap-8">
        <div className="w-1/2">
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                paddingAngle={4}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="w-1/2 space-y-2.5">
          {data.map((item) => (
            <div key={item.name} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-[10px] font-semibold text-slate-400">{item.name}</span>
              </div>
              <span className="text-[10px] font-bold text-white">
                ₹{item.value.toLocaleString('en-IN')}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
