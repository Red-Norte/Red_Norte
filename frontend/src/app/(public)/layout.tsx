import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import PublicNavbar from '@/components/layout/PublicNavbar';

export const metadata: Metadata = {
  title: 'Servicio de Salud Red Norte',
};

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const isLoggedIn = cookieStore.has('rednorte_token');

  return (
    <div style={{ minHeight: '100vh', background: 'var(--rn-bg-dark)' }}>
      <PublicNavbar isLoggedIn={isLoggedIn} />
      <main style={{ paddingTop: '72px' }}>
        {children}
      </main>
    </div>
  );
}
