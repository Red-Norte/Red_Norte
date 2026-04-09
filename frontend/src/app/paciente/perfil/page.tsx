'use client';

import { useState, useEffect } from 'react';
import { User, Mail, Phone, Save, IdCard } from 'lucide-react';

export default function PerfilPage() {
  const [perfil, setPerfil] = useState({
    rut: '',
    nombre: '',
    apellido: '',
    email: '',
    telefono: '',
    fechaNacimiento: '',
    prevision: 'FONASA'
  });
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);

  useEffect(() => {
    fetch('/api/usuarios/perfil')
      .then(res => res.json())
      .then(data => {
        if (data && data.rut) {
          setPerfil(data);
        }
        setPageLoading(false);
      })
      .catch(() => setPageLoading(false));
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    try {
      await fetch('/api/usuarios/perfil', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(perfil)
      });
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch {}
    setLoading(false);
  };

  if (pageLoading) return <div style={{ color: '#94a3b8' }}>Cargando perfil...</div>;

  return (
    <div className="animate-fade-in">
      <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#f1f5f9', marginBottom: '0.5rem' }}>Mi Perfil</h1>
      <p style={{ color: '#94a3b8', marginBottom: '2.5rem', fontSize: '0.9375rem' }}>Revisa y actualiza tu información de contacto.</p>

      <div style={{ maxWidth: 640 }}>
        {saved && (
          <div className="alert-banner alert-success" style={{ marginBottom: '1.5rem' }}>
            ✓ Datos actualizados correctamente.
          </div>
        )}

        {/* Campo RUT (no editable) */}
        <div className="glass-card" style={{ padding: '1.25rem 1.5rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(6,182,212,0.15)', border: '1px solid rgba(6,182,212,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <IdCard size={20} color="#67e8f9" />
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>RUT (no modificable)</div>
            <div style={{ fontSize: '1.125rem', fontWeight: 700, color: '#f1f5f9' }}>{perfil.rut}</div>
          </div>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
            <div>
              <label className="rn-label">Nombres</label>
              <input type="text" value={perfil.nombre} onChange={e => setPerfil(p => ({ ...p, nombre: e.target.value }))} className="rn-input" required />
            </div>
            <div>
              <label className="rn-label">Apellidos</label>
              <input type="text" value={perfil.apellido} onChange={e => setPerfil(p => ({ ...p, apellido: e.target.value }))} className="rn-input" required />
            </div>
          </div>

          <div>
            <label className="rn-label">Correo electrónico</label>
            <div style={{ position: 'relative' }}>
              <Mail size={17} color="#64748b" style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)' }} />
              <input type="email" value={perfil.email} onChange={e => setPerfil(p => ({ ...p, email: e.target.value }))} className="rn-input" style={{ paddingLeft: '2.75rem' }} />
            </div>
          </div>

          <div>
            <label className="rn-label">Teléfono de contacto</label>
            <div style={{ position: 'relative' }}>
              <Phone size={17} color="#64748b" style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)' }} />
              <input type="tel" value={perfil.telefono} onChange={e => setPerfil(p => ({ ...p, telefono: e.target.value }))} className="rn-input" style={{ paddingLeft: '2.75rem' }} />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
            <div>
              <label className="rn-label">Fecha de nacimiento</label>
              <input type="date" value={perfil.fechaNacimiento} onChange={e => setPerfil(p => ({ ...p, fechaNacimiento: e.target.value }))} className="rn-input" />
            </div>
            <div>
              <label className="rn-label">Previsión</label>
              <select value={perfil.prevision} onChange={e => setPerfil(p => ({ ...p, prevision: e.target.value }))} className="rn-input" style={{ appearance: 'none' }}>
                <option>FONASA</option>
                <option>ISAPRE</option>
                <option>Sin previsión</option>
              </select>
            </div>
          </div>

          <button type="submit" className="btn-primary" disabled={loading} style={{ padding: '0.875rem 2rem', marginTop: '0.5rem', alignSelf: 'flex-start' }}>
            <Save size={17} /> {loading ? 'Guardando...' : 'Guardar cambios'}
          </button>
        </form>
      </div>
    </div>
  );
}
