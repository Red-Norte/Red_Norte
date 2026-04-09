'use client';

import { useState } from 'react';
import { Plus, Pencil, ToggleLeft, ToggleRight, Building2 } from 'lucide-react';

const mockHospitales = [
  { id: 1, nombre: 'Hospital Regional de Iquique', ciudad: 'Iquique', tipo: 'Alta Complejidad', camas: 350, estado: 'ACTIVO' },
  { id: 2, nombre: 'Hospital Dr. Juan Noé Crevani', ciudad: 'Arica', tipo: 'Alta Complejidad', camas: 320, estado: 'ACTIVO' },
  { id: 3, nombre: 'Hospital de Calama Dr. Carlos Cisternas', ciudad: 'Calama', tipo: 'Mediana Complejidad', camas: 180, estado: 'ACTIVO' },
  { id: 4, nombre: 'Hospital Comunitario de Pozo Almonte', ciudad: 'Pozo Almonte', tipo: 'Baja Complejidad', camas: 45, estado: 'INACTIVO' },
];

export default function AdminHospitalesPage() {
  const [hospitales, setHospitales] = useState(mockHospitales);
  const [showForm, setShowForm] = useState(false);

  const toggleEstado = (id: number) => {
    setHospitales(prev => prev.map(h =>
      h.id === id ? { ...h, estado: h.estado === 'ACTIVO' ? 'INACTIVO' : 'ACTIVO' } : h
    ));
  };

  return (
    <div className="animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#f1f5f9', marginBottom: '0.25rem' }}>Gestión de Hospitales</h1>
          <p style={{ color: '#94a3b8' }}>{hospitales.filter(h => h.estado === 'ACTIVO').length} establecimientos activos</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary">
          <Plus size={17} /> Nuevo Hospital
        </button>
      </div>

      {/* Formulario alta */}
      {showForm && (
        <div className="glass-card" style={{ padding: '2rem', marginBottom: '2rem' }}>
          <h3 style={{ fontSize: '1.125rem', fontWeight: 700, color: '#f1f5f9', marginBottom: '1.5rem' }}>Registrar Nuevo Establecimiento</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem' }}>
            <div><label className="rn-label">Nombre del Hospital</label><input type="text" className="rn-input" placeholder="Hospital de..." /></div>
            <div><label className="rn-label">Ciudad</label><input type="text" className="rn-input" placeholder="Iquique..." /></div>
            <div><label className="rn-label">Tipo</label>
              <select className="rn-input" style={{ appearance: 'none' }}>
                <option>Alta Complejidad</option><option>Mediana Complejidad</option><option>Baja Complejidad</option>
              </select>
            </div>
            <div><label className="rn-label">Nº Camas</label><input type="number" className="rn-input" placeholder="100" /></div>
          </div>
          <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
            <button className="btn-primary">Guardar Hospital</button>
            <button className="btn-secondary" onClick={() => setShowForm(false)}>Cancelar</button>
          </div>
        </div>
      )}

      <div className="glass-card" style={{ overflowX: 'auto' }}>
        <table className="rn-table">
          <thead>
            <tr><th>Hospital</th><th>Ciudad</th><th>Tipo</th><th>Camas</th><th>Estado</th><th>Acciones</th></tr>
          </thead>
          <tbody>
            {hospitales.map(h => (
              <tr key={h.id}>
                <td style={{ fontWeight: 600, color: '#e2e8f0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Building2 size={16} color="#67e8f9" /> {h.nombre}
                </td>
                <td>{h.ciudad}</td>
                <td><span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>{h.tipo}</span></td>
                <td>{h.camas}</td>
                <td>
                  <span className={`badge ${h.estado === 'ACTIVO' ? 'badge-baja' : 'badge-cancelado'}`}>
                    {h.estado}
                  </span>
                </td>
                <td>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button className="btn-secondary" style={{ padding: '0.375rem 0.75rem', fontSize: '0.75rem' }}>
                      <Pencil size={13} /> Editar
                    </button>
                    <button
                      onClick={() => toggleEstado(h.id)}
                      className={h.estado === 'ACTIVO' ? 'btn-danger' : 'btn-success'}
                      style={{ padding: '0.375rem 0.75rem', fontSize: '0.75rem' }}
                    >
                      {h.estado === 'ACTIVO' ? <ToggleLeft size={13} /> : <ToggleRight size={13} />}
                      {h.estado === 'ACTIVO' ? 'Desactivar' : 'Activar'}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
