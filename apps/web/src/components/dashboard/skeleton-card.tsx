'use client';

export function SkeletonCard() {
  return (
    <div className="bg-slate-950/60 border border-slate-800/80 rounded-2xl p-5 animate-pulse">
      <div className="flex items-start justify-between mb-4">
        <div className="h-3 w-24 bg-slate-800 rounded" />
        <div className="w-9 h-9 rounded-xl bg-slate-800" />
      </div>
      <div className="h-7 w-28 bg-slate-800 rounded mb-2" />
      <div className="h-2.5 w-16 bg-slate-800/60 rounded" />
    </div>
  );
}

export function SkeletonRenewals() {
  return (
    <div className="bg-slate-950/60 border border-slate-800/80 rounded-2xl p-6 animate-pulse">
      <div className="h-4 w-36 bg-slate-800 rounded mb-1" />
      <div className="h-2.5 w-20 bg-slate-800/60 rounded mb-5" />
      {[1, 2, 3].map((i) => (
        <div key={i} className="flex items-center justify-between bg-slate-900/50 border border-slate-900/80 rounded-xl p-3.5 mb-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-slate-800" />
            <div>
              <div className="h-3 w-24 bg-slate-800 rounded mb-1.5" />
              <div className="h-2 w-16 bg-slate-800/60 rounded" />
            </div>
          </div>
          <div className="text-right">
            <div className="h-3 w-14 bg-slate-800 rounded mb-1.5 ml-auto" />
            <div className="h-2 w-10 bg-slate-800/60 rounded ml-auto" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function SkeletonChart() {
  return (
    <div className="bg-slate-950/60 border border-slate-800/80 rounded-2xl p-6 animate-pulse">
      <div className="h-4 w-36 bg-slate-800 rounded mb-1" />
      <div className="h-2.5 w-20 bg-slate-800/60 rounded mb-8" />
      <div className="h-[200px] bg-slate-800/40 rounded-xl" />
    </div>
  );
}
