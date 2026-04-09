import DashboardCard from '@/components/ui/DashboardCard';
import { CalendarDays, Users, CheckCircle2, Clock } from 'lucide-react';
import Link from 'next/link';
import StatusBadge from '@/components/ui/StatusBadge';

const citasHoy = [
  { id: 1, hora: '08:30', nombre: 'María González', rut: '15.234.567-8', tipo: 'CONSULTA', prioridad: 'MEDIA', estado: 'PENDIENTE' },
  { id: 2, hora: '09:00', nombre: 'Pedro Ramírez', rut: '12.345.678-9', tipo: 'URGENCIA', prioridad: 'MAXIMA', estado: 'PENDIENTE' },
  { id: 3, hora: '10:30', nombre: 'Elena Vásquez', rut: '18.765.432-1', tipo: 'PROCEDIMIENTO', prioridad: 'ALTA', estado: 'ATENDIDO' },
];

export default function DoctorDashboard() {
  const pendientes = citasHoy.filter(c => c.estado === 'PENDIENTE').length;
  const atendidas = citasHoy.filter(c => c.estado === 'ATENDIDO').length;

  return (
    <div className="animate-fade-in">
      <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#f1f5f9', marginBottom: '0.25rem' }}>
        Calendario de Hoy
      </h1>
      <p style={{ color: '#94a3b8', marginBottom: '2.5rem' }}>
        {new Date().toLocaleDateString('es-CL', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
      </p>

      <div className="stats-grid" style={{ marginBottom: '2.5rem' }}>
        <DashboardCard title="Total Citas Hoy" value={citasHoy.length} icon={CalendarDays} color="blue" />
        <DashboardCard title="Pendientes" value={pendientes} icon={Clock} color="amber" />
        <DashboardCard title="Atendidos" value={atendidas} icon={CheckCircle2} color="green" />
      </div>

      {/* Lista de pacientes del día */}
      <div style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ fontSize: '1.125rem', fontWeight: 700, color: '#e2e8f0' }}>Pacientes del día</h2>
        <Link href="/doctor/citas" className="btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.8125rem' }}>
          Ver todos
        </Link>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
        {citasHoy.sort((a, b) => a.hora.localeCompare(b.hora)).map((cita) => (
          <div key={cita.id} className="glass-card" style={{
            padding: '1.25rem 1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem',
            borderLeft: `4px solid ${cita.estado === 'ATENDIDO' ? '#22c55e' : cita.prioridad === 'MAXIMA' ? '#ef4444' : '#2484d8'}`
          }}>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#5aa6e3', minWidth: 60 }}>{cita.hora}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 700, color: '#f1f5f9', marginBottom: '0.2rem' }}>{cita.nombre}</div>
              <div style={{ fontSize: '0.8rem', color: '#64748b' }}>RUT: {cita.rut}</div>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
              <StatusBadge value={cita.tipo} type="tipo" />
              <StatusBadge value={cita.prioridad} type="prioridad" />
              <StatusBadge value={cita.estado} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
