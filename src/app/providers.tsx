'use client';

import { AuthProvider, useAuth } from '@/features/auth/hooks/useAuth';
import { ThemeProvider } from '@/hooks/useTheme';
import { SyncProvider } from '@/hooks/useSync';
import { ToastProvider } from '@/components/ui/Toast';
import { ConfirmModalProvider } from '@/components/ui/ConfirmModal';
import BottomNav from '@/components/layout/BottomNav';
import Header from '@/components/layout/Header';
import { usePathname } from 'next/navigation';

import { useEffect } from 'react';
import { PageSkeleton } from '@/components/ui/Skeleton';

function AppShell({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const pathname = usePathname();
  const isLoginPage = pathname === '/login';

  useEffect(() => {
    // Hide (never remove) the static startup shell. It is rendered by React in
    // the root layout, so deleting it from the DOM breaks React's reconciliation
    // and crashes every client-side navigation with "This page couldn't load".
    document.documentElement.setAttribute('data-app-ready', 'true');
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  if (loading) {
    return (
      <div className="app-layout">
        <PageSkeleton />
      </div>
    );
  }

  if (isLoginPage) {
    return <>{children}</>;
  }

  return (
    <SyncProvider userId={user?.id ?? null}>
      <div className="app-layout">
        <Header />
        <main className="app-content">
          {children}
        </main>
        <BottomNav />
      </div>
    </SyncProvider>
  );
}

export function ClientProviders({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ToastProvider>
          <ConfirmModalProvider />
          <AppShell>{children}</AppShell>
        </ToastProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
