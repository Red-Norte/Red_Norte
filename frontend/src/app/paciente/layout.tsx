import { headers, cookies } from 'next/headers';
import SidebarDinamico from '@/components/layout/SidebarDinamico';
import { jwtVerify } from 'jose';

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || 'rednorte-secret-key-change-in-production-2026'
);

export default async function PacienteLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const token = cookieStore.get('rednorte_token')?.value;

  let userName = "Paciente";
  if (token) {
    try {
      const { payload } = await jwtVerify(token, JWT_SECRET);
      if (payload.nombre) userName = payload.nombre as string;
    } catch {
      // Si falla, el middleware eventualmente redirige al /login
    }
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--rn-bg-dark)' }}>
      <SidebarDinamico role="PACIENTE" nombre={userName} />
      <main className="main-layout">
        {/* Topbar genérico Paciente */}
        <div className="topbar">
          <div style={{ fontSize: '1.125rem', fontWeight: 600, color: '#f1f5f9' }}>Portal de Salud</div>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <span className="badge badge-baja">Cuenta Activa</span>
          </div>
        </div>
        <div className="page-container">
          {children}
        </div>
      </main>
    </div>
  );
}
