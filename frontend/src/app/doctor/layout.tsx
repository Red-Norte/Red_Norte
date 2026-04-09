import SidebarDinamico from '@/components/layout/SidebarDinamico';

export default function DoctorLayout({ children }: { children: React.ReactNode }) {
  const nombre = "Roberto Díaz";
  const especialidad = "Cardiología";

  return (
    <div style={{ minHeight: '100vh', background: 'var(--rn-bg-dark)' }}>
      <SidebarDinamico role="DOCTOR" nombre={nombre} especialidad={especialidad} />
      <main className="main-layout">
        <div className="topbar">
          <div style={{ fontSize: '1.125rem', fontWeight: 600, color: '#f1f5f9' }}>Panel Médico</div>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
              Hoy: {new Date().toLocaleDateString('es-CL', { weekday: 'long', day: 'numeric', month: 'long' })}
            </span>
            <span className="badge badge-atendido">Turno Activo</span>
          </div>
        </div>
        <div className="page-container">
          {children}
        </div>
      </main>
    </div>
  );
}
