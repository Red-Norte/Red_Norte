import DashboardCard from '@/components/ui/DashboardCard';
import { Users, Building2, UserRound, ClipboardList, TrendingDown, TrendingUp, Clock, AlertTriangle } from 'lucide-react';

const kpis = {
  totalPacientesEspera: 1_248,
  citasHoy: 347,
  totalHospitales: 12,
  totalDoctores: 89,
  tiempoPromedioEspera: 4,
  tasaCancelacion: 6.2,
  citasAtendidas: 312,
  urgenciasActivas: 14,
};

const ultimasAltas = [
  { nombre: 'Dr. Claudio Vega', especialidad: 'Traumatología', hospital: 'Hospital Regional de Iquique', fecha: '2026-04-02' },
  { nombre: 'Dra. Mónica Salinas', especialidad: 'Pediatría', hospital: 'Hospital Dr. Juan Noé Crevani', fecha: '2026-04-01' },
  { nombre: 'Dr. Andrés Torres', especialidad: 'Gastroenterología', hospital: 'Hospital de Calama', fecha: '2026-03-30' },
];

export default function AdminDashboard() {
  return (
    <div className="animate-fade-in">
      <div style={{ marginBottom: '2.5rem' }}>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#f1f5f9', marginBottom: '0.25rem' }}>KPIs del Sistema</h1>
        <p style={{ color: '#94a3b8' }}>Indicadores en tiempo real — Red Norte de Chile</p>
      </div>

      <div className="stats-grid" style={{ marginBottom: '2.5rem' }}>
        <DashboardCard title="Pacientes en Lista de Espera" value={kpis.totalPacientesEspera.toLocaleString()} icon={ClipboardList} color="amber" trend={{ value: -3.1, label: 'vs semana pasada' }} />
        <DashboardCard title="Citas Hoy" value={kpis.citasHoy} icon={Clock} color="blue" trend={{ value: 8, label: 'vs ayer' }} />
        <DashboardCard title="Urgencias Activas" value={kpis.urgenciasActivas} icon={AlertTriangle} color="red" />
        <DashboardCard title="Citas Atendidas" value={kpis.citasAtendidas} icon={Users} color="green" trend={{ value: 5, label: 'vs ayer' }} />
        <DashboardCard title="Hospitales Activos" value={kpis.totalHospitales} icon={Building2} color="cyan" />
        <DashboardCard title="Médicos Registrados" value={kpis.totalDoctores} icon={UserRound} color="purple" />
        <DashboardCard title="Tiempo Prom. Espera" value={`${kpis.tiempoPromedioEspera} días`} icon={TrendingDown} color="amber" />
        <DashboardCard title="Tasa de Cancelación" value={`${kpis.tasaCancelacion}%`} icon={TrendingUp} color="red" />
      </div>

      {/* Últimas altas de médicos */}
      <div>
        <h2 style={{ fontSize: '1.125rem', fontWeight: 700, color: '#e2e8f0', marginBottom: '1.25rem' }}>Últimos médicos dados de alta</h2>
        <div className="glass-card" style={{ overflowX: 'auto' }}>
          <table className="rn-table">
            <thead>
              <tr>
                <th>Médico</th>
                <th>Especialidad</th>
                <th>Hospital Asignado</th>
                <th>Fecha Alta</th>
              </tr>
            </thead>
            <tbody>
              {ultimasAltas.map((m, i) => (
                <tr key={i}>
                  <td style={{ fontWeight: 600, color: '#e2e8f0' }}>{m.nombre}</td>
                  <td><span className="badge badge-atendido">{m.especialidad}</span></td>
                  <td style={{ color: '#94a3b8' }}>{m.hospital}</td>
                  <td style={{ color: '#64748b' }}>{m.fecha}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
