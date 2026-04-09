import StatusBadge from '@/components/ui/StatusBadge';
import { ClipboardList } from 'lucide-react';

const mockHistorial = [
  { id: 10, fecha: '2026-04-01', paciente: 'Ana Castro', rut: '16.123.456-7', tipo: 'CONSULTA', diagnostico: 'HTA grado 1', resultado: 'ATENDIDO' },
  { id: 11, fecha: '2026-04-01', paciente: 'Carlos Villar', rut: '11.987.654-3', tipo: 'URGENCIA', diagnostico: 'Angina inestable', resultado: 'ATENDIDO' },
  { id: 12, fecha: '2026-03-31', paciente: 'Sofía Pinto', rut: '19.234.567-1', tipo: 'PROCEDIMIENTO', diagnostico: 'Holter normal', resultado: 'ATENDIDO' },
  { id: 13, fecha: '2026-03-31', paciente: 'Mario Soto', rut: '13.654.321-K', tipo: 'CONSULTA', diagnostico: 'Seguimiento post IAM', resultado: 'ATENDIDO' },
  { id: 14, fecha: '2026-03-30', paciente: 'Lucía Reyes', rut: '17.345.678-2', tipo: 'CONSULTA', diagnostico: 'Arritmia benigna', resultado: 'ATENDIDO' },
];

export default function DoctorHistorialPage() {
  return (
    <div className="animate-fade-in">
      <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#f1f5f9', marginBottom: '0.5rem' }}>Historial de Atenciones</h1>
      <p style={{ color: '#94a3b8', marginBottom: '2.5rem', fontSize: '0.9375rem' }}>
        Registro de todas las atenciones realizadas. Total: {mockHistorial.length} registros.
      </p>

      <div className="glass-card" style={{ overflowX: 'auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--rn-border)' }}>
          <ClipboardList size={18} color="#5aa6e3" />
          <span style={{ fontWeight: 600, color: '#e2e8f0' }}>Atenciones Registradas</span>
        </div>
        <table className="rn-table">
          <thead>
            <tr>
              <th>Fecha</th>
              <th>Paciente</th>
              <th>RUT</th>
              <th>Tipo Atención</th>
              <th>Diagnóstico</th>
              <th>Resultado</th>
            </tr>
          </thead>
          <tbody>
            {mockHistorial.map(h => (
              <tr key={h.id}>
                <td style={{ color: '#94a3b8' }}>{h.fecha}</td>
                <td style={{ fontWeight: 600, color: '#e2e8f0' }}>{h.paciente}</td>
                <td style={{ color: '#64748b', fontSize: '0.8125rem' }}>{h.rut}</td>
                <td><StatusBadge value={h.tipo} type="tipo" /></td>
                <td style={{ color: '#cbd5e1' }}>{h.diagnostico}</td>
                <td><StatusBadge value={h.resultado} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
