'use client';

import { useState } from 'react';
import { Search, ShieldCheck, UserX } from 'lucide-react';

const mockUsuarios = [
  { id: 1, nombre: 'Administrador Principal', email: 'admin@rednorte.cl', rut: '11.111.111-1', rol: 'ADMIN', estado: 'ACTIVO' },
  { id: 2, nombre: 'Dr. Roberto Díaz', email: 'r.diaz@rednorte.cl', rut: '10.234.567-8', rol: 'DOCTOR', estado: 'ACTIVO' },
  { id: 3, nombre: 'Juan Pérez González', email: 'juan.perez@correo.cl', rut: '13.456.789-0', rol: 'PACIENTE', estado: 'ACTIVO' },
  { id: 4, nombre: 'María González', email: 'maria.g@correo.cl', rut: '15.234.567-8', rol: 'PACIENTE', estado: 'ACTIVO' },
  { id: 5, nombre: 'Dra. Ana López', email: 'a.lopez@rednorte.cl', rut: '12.876.543-2', rol: 'DOCTOR', estado: 'ACTIVO' },
  { id: 6, nombre: 'Luis Morales', email: 'l.morales@correo.cl', rut: '17.999.888-7', rol: 'PACIENTE', estado: 'INACTIVO' },
];

const rolColor: Record<string, { bg: string; color: string; border: string }> = {
  ADMIN:    { bg: 'rgba(168,85,247,0.15)', color: '#c084fc', border: 'rgba(168,85,247,0.3)' },
  DOCTOR:   { bg: 'rgba(6,182,212,0.15)',  color: '#67e8f9', border: 'rgba(6,182,212,0.3)' },
  PACIENTE: { bg: 'rgba(34,197,94,0.12)',  color: '#86efac', border: 'rgba(34,197,94,0.25)' },
};

export default function AdminUsuariosPage() {
  const [usuarios, setUsuarios] = useState(mockUsuarios);
  const [busqueda, setBusqueda] = useState('');

  const filtrados = usuarios.filter(u =>
    u.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
    u.email.toLowerCase().includes(busqueda.toLowerCase()) ||
    u.rut.includes(busqueda)
  );

  const cambiarRol = (id: number, nuevoRol: string) => {
    setUsuarios(prev => prev.map(u => u.id === id ? { ...u, rol: nuevoRol } : u));
  };

  const toggleEstado = (id: number) => {
    setUsuarios(prev => prev.map(u =>
      u.id === id ? { ...u, estado: u.estado === 'ACTIVO' ? 'INACTIVO' : 'ACTIVO' } : u
    ));
  };

  return (
    <div className="animate-fade-in">
      <div style={{ marginBottom: '2.5rem' }}>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#f1f5f9', marginBottom: '0.25rem' }}>Gestión de Usuarios</h1>
        <p style={{ color: '#94a3b8' }}>{usuarios.filter(u => u.estado === 'ACTIVO').length} usuarios activos en el sistema</p>
      </div>

      {/* Buscador */}
      <div style={{ position: 'relative', maxWidth: 480, marginBottom: '2rem' }}>
        <Search size={17} color="#64748b" style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)' }} />
        <input
          type="text" placeholder="Buscar por nombre, email o RUT..."
          value={busqueda} onChange={e => setBusqueda(e.target.value)}
          className="rn-input" style={{ paddingLeft: '2.75rem' }}
        />
      </div>

      {/* Resumen por rol */}
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
        {Object.entries(rolColor).map(([rol, c]) => (
          <div key={rol} style={{ padding: '0.5rem 1.125rem', borderRadius: 10, background: c.bg, border: `1px solid ${c.border}`, fontSize: '0.8125rem', fontWeight: 600, color: c.color }}>
            {rol}: {usuarios.filter(u => u.rol === rol).length}
          </div>
        ))}
      </div>

      <div className="glass-card" style={{ overflowX: 'auto' }}>
        <table className="rn-table">
          <thead>
            <tr><th>Usuario</th><th>RUT</th><th>Email</th><th>Rol</th><th>Estado</th><th>Acciones</th></tr>
          </thead>
          <tbody>
            {filtrados.map(u => {
              const rc = rolColor[u.rol] || rolColor.PACIENTE;
              return (
                <tr key={u.id}>
                  <td style={{ fontWeight: 600, color: '#e2e8f0' }}>{u.nombre}</td>
                  <td style={{ color: '#64748b', fontSize: '0.8125rem' }}>{u.rut}</td>
                  <td style={{ color: '#94a3b8', fontSize: '0.875rem' }}>{u.email}</td>
                  <td>
                    <select
                      value={u.rol}
                      onChange={e => cambiarRol(u.id, e.target.value)}
                      style={{
                        background: rc.bg, color: rc.color, border: `1px solid ${rc.border}`,
                        borderRadius: 8, padding: '0.25rem 0.625rem', fontSize: '0.75rem', fontWeight: 600,
                        cursor: 'pointer', outline: 'none',
                      }}
                    >
                      <option value="PACIENTE">PACIENTE</option>
                      <option value="DOCTOR">DOCTOR</option>
                      <option value="ADMIN">ADMIN</option>
                    </select>
                  </td>
                  <td>
                    <span className={`badge ${u.estado === 'ACTIVO' ? 'badge-baja' : 'badge-cancelado'}`}>
                      {u.estado}
                    </span>
                  </td>
                  <td>
                    <button
                      onClick={() => toggleEstado(u.id)}
                      className={u.estado === 'ACTIVO' ? 'btn-danger' : 'btn-success'}
                      style={{ padding: '0.375rem 0.875rem', fontSize: '0.75rem' }}
                      disabled={u.rol === 'ADMIN'}
                      title={u.rol === 'ADMIN' ? 'No se puede desactivar un ADMIN' : ''}
                    >
                      {u.estado === 'ACTIVO' ? <><UserX size={13} /> Desactivar</> : <><ShieldCheck size={13} /> Activar</>}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
