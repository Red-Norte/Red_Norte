'use client';

import { useState } from 'react';
import { Plus, UserRound, Building2, Stethoscope } from 'lucide-react';
import StatusBadge from '@/components/ui/StatusBadge';

const mockDoctores = [
  { id: 1, nombre: 'Dr. Roberto Díaz', especialidad: 'Cardiología', hospital: 'Hospital Regional de Iquique', rut: '10.234.567-8', estado: 'ACTIVO' },
  { id: 2, nombre: 'Dra. Ana López', especialidad: 'Dermatología', hospital: 'Hospital Dr. Juan Noé Crevani', rut: '12.876.543-2', estado: 'ACTIVO' },
  { id: 3, nombre: 'Dr. Carlos Reyes', especialidad: 'Traumatología', hospital: 'Hospital de Calama', rut: '14.321.987-5', estado: 'ACTIVO' },
  { id: 4, nombre: 'Dra. Lucía Fernández', especialidad: 'Neurología', hospital: 'Hospital Regional de Iquique', rut: '16.543.210-3', estado: 'INACTIVO' },
];

const hospitales = ['Hospital Regional de Iquique', 'Hospital Dr. Juan Noé Crevani', 'Hospital de Calama Dr. Carlos Cisternas'];
const especialidades = ['Cardiología', 'Dermatología', 'Gastroenterología', 'Neurología', 'Oftalmología', 'Pediatría', 'Traumatología'];

export default function AdminDoctoresPage() {
  const [doctores, setDoctores] = useState(mockDoctores);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleCrear = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const fd = new FormData(e.currentTarget);
    await new Promise(r => setTimeout(r, 800));
    const nuevo = {
      id: Date.now(), nombre: fd.get('nombre') as string,
      especialidad: fd.get('especialidad') as string,
      hospital: fd.get('hospital') as string,
      rut: fd.get('rut') as string, estado: 'ACTIVO'
    };
    setDoctores(prev => [nuevo, ...prev]);
    setShowForm(false);
    setLoading(false);
  };

  return (
    <div className="animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#f1f5f9', marginBottom: '0.25rem' }}>Gestión de Médicos</h1>
          <p style={{ color: '#94a3b8' }}>{doctores.filter(d => d.estado === 'ACTIVO').length} médicos activos registrados</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary">
          <Plus size={17} /> Dar de Alta Médico
        </button>
      </div>

      {showForm && (
        <div className="glass-card" style={{ padding: '2rem', marginBottom: '2rem', borderColor: 'rgba(168,85,247,0.3)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
            <UserRound size={20} color="#c084fc" />
            <h3 style={{ fontSize: '1.125rem', fontWeight: 700, color: '#f1f5f9' }}>Alta de Nuevo Médico</h3>
          </div>
          <form onSubmit={handleCrear} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.25rem' }}>
              <div>
                <label className="rn-label">Nombre completo</label>
                <input name="nombre" type="text" required placeholder="Dr. Juan Pérez" className="rn-input" />
              </div>
              <div>
                <label className="rn-label">RUT</label>
                <input name="rut" type="text" required placeholder="12345678-9" className="rn-input" />
              </div>
              <div>
                <label className="rn-label">Especialidad</label>
                <select name="especialidad" className="rn-input" style={{ appearance: 'none' }} required>
                  <option value="">Seleccione...</option>
                  {especialidades.map(e => <option key={e}>{e}</option>)}
                </select>
              </div>
              <div>
                <label className="rn-label">Hospital asignado</label>
                <select name="hospital" className="rn-input" style={{ appearance: 'none' }} required>
                  <option value="">Seleccione...</option>
                  {hospitales.map(h => <option key={h}>{h}</option>)}
                </select>
              </div>
              <div>
                <label className="rn-label">Correo institucional</label>
                <input name="email" type="email" required placeholder="medico@rednorte.cl" className="rn-input" />
              </div>
              <div>
                <label className="rn-label">Contraseña temporal</label>
                <input name="password" type="password" required placeholder="Mínimo 8 caracteres" className="rn-input" minLength={8} />
              </div>
            </div>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
              <button type="submit" className="btn-primary" disabled={loading}>
                {loading ? 'Registrando...' : 'Crear cuenta de médico'}
              </button>
              <button type="button" className="btn-secondary" onClick={() => setShowForm(false)}>Cancelar</button>
            </div>
          </form>
        </div>
      )}

      <div className="glass-card" style={{ overflowX: 'auto' }}>
        <table className="rn-table">
          <thead>
            <tr><th>Médico</th><th>RUT</th><th>Especialidad</th><th>Hospital</th><th>Estado</th></tr>
          </thead>
          <tbody>
            {doctores.map(d => (
              <tr key={d.id}>
                <td style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'rgba(26,102,175,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 700, color: '#5aa6e3', flexShrink: 0 }}>
                    {d.nombre.split(' ').slice(-1)[0].charAt(0)}
                  </div>
                  <span style={{ fontWeight: 600, color: '#e2e8f0' }}>{d.nombre}</span>
                </td>
                <td style={{ color: '#64748b', fontSize: '0.8125rem' }}>{d.rut}</td>
                <td>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.875rem', color: '#67e8f9' }}>
                    <Stethoscope size={13} />{d.especialidad}
                  </span>
                </td>
                <td style={{ color: '#94a3b8', fontSize: '0.875rem' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <Building2 size={13} color="#64748b" />{d.hospital}
                  </span>
                </td>
                <td><StatusBadge value={d.estado === 'ACTIVO' ? 'ATENDIDO' : 'CANCELADO'} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
