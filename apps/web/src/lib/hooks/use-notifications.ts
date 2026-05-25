import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '@/lib/api';

interface Notification {
  id: string;
  userId: string;
  subscriptionId?: string;
  type: string;
  title: string;
  message: string;
  deliveryChannel: string;
  status: string;
  scheduledAt?: string;
  sentAt?: string;
  readAt?: string | null;
  createdAt: string;
  subscription?: { name: string; category?: string } | null;
}

interface PaginatedResponse {
  data: Notification[];
  meta: { page: number; limit: number; total: number; totalPages: number };
}

export function useNotifications(status?: string, page = 1, limit = 20) {
  return useQuery<PaginatedResponse>({
    queryKey: ['notifications', status, page],
    queryFn: async () => {
      const params: any = { page, limit };
      if (status) params.status = status;
      const { data } = await api.get('/notifications', { params });
      return data.data;
    },
    staleTime: 30_000,
  });
}

export function useUnreadCount() {
  return useQuery<{ count: number }>({
    queryKey: ['notifications', 'unread-count'],
    queryFn: async () => {
      const { data } = await api.get('/notifications/unread-count');
      return data.data;
    },
    refetchInterval: 60_000,
  });
}

export function useMarkAsRead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      const { data } = await api.patch(`/notifications/${id}/read`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
    },
  });
}

export function useNotificationPreferences() {
  return useQuery({
    queryKey: ['notifications', 'preferences'],
    queryFn: async () => {
      const { data } = await api.get('/notifications/preferences');
      return data.data;
    },
    staleTime: 60_000,
  });
}

export function useUpdatePreferences() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (prefs: {
      emailNotifications?: boolean;
      pushNotifications?: boolean;
      reminderDaysBefore?: number;
    }) => {
      const { data } = await api.patch('/notifications/preferences', prefs);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications', 'preferences'] });
    },
  });
}
