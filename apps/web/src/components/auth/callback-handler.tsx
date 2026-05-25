'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuthStore } from '@/store/auth-store';
import { Loader2 } from 'lucide-react';

export default function CallbackHandler() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const login = useAuthStore((s) => s.login);
  const [error, setError] = useState('');

  useEffect(() => {
    const accessToken = searchParams.get('accessToken');
    const refreshToken = searchParams.get('refreshToken');
    const userId = searchParams.get('userId');

    if (accessToken && refreshToken) {
      login(accessToken, refreshToken, {
        id: userId || '',
        email: '',
        name: '',
      });
      router.push('/dashboard');
    } else {
      setError('Authentication failed. No tokens received.');
      setTimeout(() => router.push('/login'), 2000);
    }
  }, [searchParams, login, router]);

  return error ? (
    <>
      <p className="text-red-400 text-sm font-semibold">{error}</p>
      <p className="text-slate-500 text-xs">Redirecting to login...</p>
    </>
  ) : (
    <>
      <Loader2 className="w-6 h-6 text-brand-400 animate-spin mx-auto" />
      <p className="text-slate-400 text-sm font-medium">Completing authentication...</p>
    </>
  );
}
