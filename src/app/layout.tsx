import type { Metadata, Viewport } from 'next';
import '@/styles/globals.css';
import '@/styles/components.css';
import '@/styles/animations.css';
import { ClientProviders } from './providers';

export const metadata: Metadata = {
  title: 'Personal Manager — Your Personal Operating System',
  description: 'Manage tasks, habits, expenses, vehicles, documents, wardrobe, businesses, and more from a single mobile-first app.',
  keywords: ['personal manager', 'task manager', 'expense tracker', 'habit tracker', 'pwa'],
  authors: [{ name: 'Personal Manager' }],
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Personal Manager',
  },
  formatDetection: {
    telephone: false,
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#07070d' },
    { media: '(prefers-color-scheme: light)', color: '#f8f8fc' },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="light" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <style dangerouslySetInnerHTML={{ __html: `
          #initial-loading-shell {
            position: fixed; inset: 0; z-index: 9999; overflow: hidden;
            background: #07070d; color: #f7f7fb; padding: 24px 16px;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
          }
          html[data-app-ready] #initial-loading-shell { display: none; }
          .initial-loading-inner { width: min(100%, 480px); margin: 0 auto; }
          .initial-loading-top { display: flex; gap: 12px; align-items: center; margin: 8px 0 28px; }
          .initial-loading-logo { width: 40px; height: 40px; border-radius: 14px; background: #19182b; }
          .initial-loading-title { width: 150px; height: 18px; border-radius: 8px; }
          .initial-loading-line { height: 13px; border-radius: 7px; margin-bottom: 10px; }
          .initial-loading-card { height: 92px; border-radius: 18px; margin-top: 16px; }
          .initial-loading-row { height: 72px; border-radius: 16px; margin-top: 12px; }
          .initial-loading-shimmer {
            background: linear-gradient(90deg, #151525 0%, #292842 45%, #151525 80%);
            background-size: 220% 100%; animation: initial-loading-shimmer 1.35s ease-in-out infinite;
          }
          @keyframes initial-loading-shimmer { from { background-position: 150% 0; } to { background-position: -80% 0; } }
          @media (prefers-reduced-motion: reduce) { .initial-loading-shimmer { animation: none; } }
        ` }} />
      </head>
      <body>
        <div id="initial-loading-shell" role="status" aria-label="Loading Personal Manager">
          <div className="initial-loading-inner">
            <div className="initial-loading-top">
              <div className="initial-loading-logo initial-loading-shimmer" />
              <div className="initial-loading-title initial-loading-shimmer" />
            </div>
            <div className="initial-loading-line initial-loading-shimmer" style={{ width: '44%' }} />
            <div className="initial-loading-line initial-loading-shimmer" style={{ width: '72%' }} />
            <div className="initial-loading-card initial-loading-shimmer" />
            <div className="initial-loading-card initial-loading-shimmer" />
            <div className="initial-loading-row initial-loading-shimmer" />
            <div className="initial-loading-row initial-loading-shimmer" />
            <div className="initial-loading-row initial-loading-shimmer" />
          </div>
        </div>
        <ClientProviders>
          {children}
        </ClientProviders>
      </body>
    </html>
  );
}
