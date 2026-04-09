'use client';

import { useState } from 'react';
import { CheckCircle2, User, AlertTriangle } from 'lucide-react';
import StatusBadge from '@/components/ui/StatusBadge';

const mockPacientesHoy = [
  { id: 1, hora: '08:30', nombre: 'María González', rut: '15.234.567-8', tipoAtencion: 'CONSULTA', prioridad: 'MEDIA', estado: 'PENDIENTE', observaciones: 'Seguimiento hipertensión arterial' },
  { id: 2, hora: '09:00', nombre: 'Pedro Ramírez', rut: '12.345.678-9', tipoAtencion: 'URGENCIA', prioridad: 'MAXIMA', estado: 'PENDIENTE', observaciones: 'Dolor torácico agudo' },
  { id: 3, hora: '10:30', nombre: 'Elena Vásquez', rut: '18.765.432-1', tipoAtencion: 'PROCEDIMIENTO', prioridad: 'ALTA', estado: 'ATENDIDO', observaciones: 'Ecocardiograma de control' },
  { id: 4, hora: '11:15', nombre: 'Roberto Muñoz', rut: '14.321.987-5', tipoAtencion: 'CONSULTA', prioridad: 'BAJA', estado: 'PENDIENTE', observaciones: 'Control rutinario anual' },
];

export default function DoctorCitasPage() {
  const [pacientes, setPacientes] = useState(mockPacientesHoy);
  const [procesando, setProcesando] = useState<number | null>(null);

  const handleAtendido = async (id: number) => {
    setProcesando(id);
    // MOCK — en prod: PUT /api/v1/lista-espera/{id}/atendido
    await new Promise(r => setTimeout(r, 700));
    setPacientes(prev => prev.map(p => p.id === id ? { ...p, estado: 'ATENDIDO' } : p));
    setProcesando(null);
  };

  const pendientes = pacientes.filter(p => p.estado === 'PENDIENTE');
  const atendidos = pacientes.filter(p => p.estado === 'ATENDIDO');

  return (
    <div className="animate-fade-in">
      <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#f1f5f9', marginBottom: '0.5rem' }}>Lista de Pacientes</h1>
      <p style={{ color: '#94a3b8', marginBottom: '2.5rem', fontSize: '0.9375rem' }}>
        Pacientes citados para hoy. Marca como "Atendido" al finalizar cada consulta.
      </p>

      {/* PENDIENTES */}
      <section style={{ marginBottom: '2.5rem' }}>
        <h2 style={{ fontSize: '1.125rem', fontWeight: 700, color: '#fde047', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
          <AlertTriangle size={18} /> Por atender ({pendientes.length})
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {pendientes.map(p => (
            <div key={p.id} className="glass-card" style={{
              padding: '1.5rem',
              borderLeft: `4px solid ${p.prioridad === 'MAXIMA' ? '#ef4444' : p.prioridad === 'ALTA' ? '#f97316' : '#2484d8'}`
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                    <span style={{ fontSize: '1.125rem', fontWeight: 800, color: '#2484d8' }}>{p.hora}</span>
                    <StatusBadge value={p.prioridad} type="prioridad" />
                    <StatusBadge value={p.tipoAtencion} type="tipo" />
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', marginBottom: '0.25rem' }}>
                    <User size={16} color="#94a3b8" />
                    <span style={{ fontWeight: 700, color: '#f1f5f9', fontSize: '1.0625rem' }}>{p.nombre}</span>
                    <span style={{ color: '#64748b', fontSize: '0.85rem' }}>• {p.rut}</span>
                  </div>
                  {p.observaciones && (
                    <div style={{ marginTop: '0.625rem', padding: '0.625rem 0.875rem', background: 'rgba(255,255,255,0.03)', borderRadius: 8, fontSize: '0.85rem', color: '#94a3b8', fontStyle: 'italic' }}>
                      {p.observaciones}
                    </div>
                  )}
                </div>
                <button
                  onClick={() => handleAtendido(p.id)}
                  className="btn-success"
                  disabled={procesando === p.id}
                  style={{ padding: '0.625rem 1.25rem', fontSize: '0.875rem', flexShrink: 0 }}
                >
                  <CheckCircle2 size={17} />
                  {procesando === p.id ? 'Procesando...' : 'Marcar Atendido'}
                </button>
              </div>
            </div>
          ))}
          {pendientes.length === 0 && (
            <div className="glass-card" style={{ padding: '2rem', textAlign: 'center', color: '#64748b' }}>
              ✓ Todos los pacientes del día han sido atendidos.
            </div>
          )}
        </div>
      </section>

      {/* ATENDIDOS */}
      {atendidos.length > 0 && (
        <section>
          <h2 style={{ fontSize: '1.125rem', fontWeight: 700, color: '#86efac', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
            <CheckCircle2 size={18} /> Atendidos ({atendidos.length})
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {atendidos.map(p => (
              <div key={p.id} className="glass-card" style={{ padding: '1.125rem 1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem', opacity: 0.65 }}>
                <span style={{ fontWeight: 700, color: '#5aa6e3', minWidth: 50 }}>{p.hora}</span>
                <span style={{ flex: 1, color: '#cbd5e1', fontWeight: 500 }}>{p.nombre}</span>
                <span style={{ color: '#64748b', fontSize: '0.85rem' }}>{p.rut}</span>
                <StatusBadge value="ATENDIDO" />
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
