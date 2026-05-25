import { Suspense } from 'react';
import { CreditCard, Loader2 } from 'lucide-react';
import CallbackHandler from '@/components/auth/callback-handler';

function CallbackFallback() {
  return (
    <>
      <Loader2 className="w-6 h-6 text-brand-400 animate-spin mx-auto" />
      <p className="text-slate-400 text-sm font-medium">Loading...</p>
    </>
  );
}

export default function AuthCallbackPage() {
  return (
    <div className="min-h-screen bg-[#07090e] text-[#f8fafc] flex items-center justify-center p-4 font-['Plus_Jakarta_Sans',sans-serif]">
      <div className="text-center space-y-4">
        <div className="w-14 h-14 rounded-xl bg-gradient-to-tr from-brand-500 to-indigo-500 flex items-center justify-center mx-auto shadow-lg shadow-brand-500/20">
          <CreditCard className="w-7 h-7 text-white" />
        </div>
        <Suspense fallback={<CallbackFallback />}>
          <CallbackHandler />
        </Suspense>
      </div>
    </div>
  );
}
