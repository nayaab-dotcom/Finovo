'use client';

import { Bell, Mail, CheckCircle, Clock, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { useNotifications, useMarkAsRead } from '@/lib/hooks/use-notifications';

const TYPE_ICONS: Record<string, React.ReactNode> = {
  RENEWAL_REMINDER: <Clock className="w-4 h-4 text-amber-400" />,
  FAILED_PAYMENT: <Mail className="w-4 h-4 text-red-400" />,
  PRICE_INCREASE: <Bell className="w-4 h-4 text-orange-400" />,
  TRIAL_ENDING: <Bell className="w-4 h-4 text-purple-400" />,
};

const TYPE_LABELS: Record<string, string> = {
  IN_APP: 'In-App',
  EMAIL: 'Email',
};

function timeAgo(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins} min ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return new Date(dateStr).toLocaleDateString();
}

export default function NotificationsPage() {
  const { data, isLoading, isError, error } = useNotifications();
  const markAsRead = useMarkAsRead();

  const notifications = data?.data ?? [];

  const handleMarkAsRead = (id: string) => {
    markAsRead.mutate(id);
  };

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <div className="p-4 rounded-xl bg-red-950/20 border border-red-800/40">
          <p className="text-sm font-semibold text-red-400">
            Failed to load notifications: {(error as any)?.message || 'Unknown error'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link
          href="/dashboard"
          className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-900/60 transition-all"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-extrabold text-white">Notifications</h1>
          <p className="text-xs text-slate-500 font-medium mt-1">
            {data?.meta?.total ?? 0} total notification{(data?.meta?.total ?? 0) !== 1 ? 's' : ''}
          </p>
        </div>
      </div>

      {/* List */}
      {isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-20 bg-slate-900/50 rounded-xl animate-pulse" />
          ))}
        </div>
      ) : notifications.length === 0 ? (
        <div className="flex flex-col items-center justify-center min-h-[40vh] gap-4">
          <div className="w-16 h-16 rounded-2xl bg-slate-900/50 border border-slate-800/50 flex items-center justify-center">
            <Bell className="w-8 h-8 text-slate-600" />
          </div>
          <div className="text-center">
            <p className="text-lg font-bold text-white">No notifications yet</p>
            <p className="text-sm text-slate-500 mt-1">
              You&apos;ll see renewal reminders and alerts here.
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-2">
          {notifications.map((n) => (
            <div
              key={n.id}
              className={`group flex items-start gap-4 p-4 rounded-xl border transition-all ${
                !n.readAt
                  ? 'bg-brand-500/5 border-brand-500/20'
                  : 'bg-slate-900/30 border-slate-800/30 hover:bg-slate-900/50'
              }`}
            >
              <div className="w-10 h-10 rounded-xl bg-slate-900/80 border border-slate-800/50 flex items-center justify-center flex-shrink-0">
                {TYPE_ICONS[n.type] || <Bell className="w-4 h-4 text-slate-400" />}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className={`text-sm truncate ${!n.readAt ? 'font-bold text-white' : 'font-semibold text-slate-300'}`}>
                    {n.title}
                  </p>
                  {!n.readAt && (
                    <span className="w-2 h-2 rounded-full bg-brand-500 flex-shrink-0" />
                  )}
                </div>
                <p className="text-xs text-slate-400 mt-0.5 line-clamp-2">{n.message}</p>
                <div className="flex items-center gap-3 mt-2">
                  <span className="text-[10px] text-slate-600 font-medium">{timeAgo(n.createdAt)}</span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800/50 text-slate-500 font-medium">
                    {TYPE_LABELS[n.deliveryChannel] || n.deliveryChannel}
                  </span>
                </div>
              </div>

              {!n.readAt && (
                <button
                  onClick={() => handleMarkAsRead(n.id)}
                  className="p-2 rounded-lg text-slate-500 hover:text-brand-400 hover:bg-brand-500/10 transition-all opacity-0 group-hover:opacity-100"
                  title="Mark as read"
                >
                  <CheckCircle className="w-4 h-4" />
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Pagination */}
      {data?.meta && data.meta.totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 pt-4">
          {Array.from({ length: data.meta.totalPages }).map((_, i) => (
            <span
              key={i}
              className={`w-2 h-2 rounded-full ${
                i + 1 === data.meta.page ? 'bg-brand-500' : 'bg-slate-700'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
