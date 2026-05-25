'use client';

import { LucideIcon } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: string;
  subtitle?: string;
  icon: LucideIcon;
  gradient: string;
}

export default function StatsCard({ title, value, subtitle, icon: Icon, gradient }: StatsCardProps) {
  return (
    <div className="bg-slate-950/60 border border-slate-800/80 rounded-2xl p-5 hover:border-slate-700/80 transition-all">
      <div className="flex items-start justify-between mb-4">
        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">{title}</p>
        <div className={`w-9 h-9 rounded-xl ${gradient} flex items-center justify-center`}>
          <Icon className="w-4 h-4 text-white" />
        </div>
      </div>
      <div className="text-2xl font-extrabold text-white">{value}</div>
      {subtitle && <p className="text-[10px] text-slate-500 mt-1 font-medium">{subtitle}</p>}
    </div>
  );
}
