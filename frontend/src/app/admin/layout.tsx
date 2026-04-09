import SidebarDinamico from '@/components/layout/SidebarDinamico';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--rn-bg-dark)' }}>
      <SidebarDinamico role="ADMIN" nombre="Administrador" />
      <main className="main-layout">
        <div className="topbar">
          <div style={{ fontSize: '1.125rem', fontWeight: 600, color: '#f1f5f9' }}>Panel Administrativo</div>
          <span className="badge" style={{ background: 'rgba(168,85,247,0.15)', color: '#c084fc', border: '1px solid rgba(168,85,247,0.3)' }}>
            ADMIN
          </span>
        </div>
        <div className="page-container">
          {children}
        </div>
      </main>
    </div>
  );
}
