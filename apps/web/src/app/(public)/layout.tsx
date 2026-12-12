import type { Viewport } from 'next';
import { EmergencyBar } from '@/components/public/EmergencyBar';
import { Header } from '@/components/public/Header';
import { Footer } from '@/components/public/Footer';
import { NewsTicker } from '@/components/public/NewsTicker';
import { MotionProvider } from '@/components/motion/MotionProvider';
import { publicApi, type TickerItem } from '@/lib/api/publicApi';

export const viewport: Viewport = {
  themeColor: '#2E1A47',
};

/** A tarja é complementar: se a API falhar, o portal segue sem ela. */
async function loadTicker(): Promise<TickerItem[]> {
  try {
    return await publicApi.newsTicker();
  } catch {
    return [];
  }
}

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const tickerItems = await loadTicker();

  return (
    <MotionProvider>
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--background)' }}>
        <EmergencyBar />
        <Header />
        <div style={{ flex: 1 }}>{children}</div>
        <Footer />
        <NewsTicker items={tickerItems} />
      </div>
    </MotionProvider>
  );
}
