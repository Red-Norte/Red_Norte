'use client';

import { useState, useEffect } from 'react';
import {
  CalendarDays, XCircle, Clock, MapPin, Stethoscope, User,
  CheckCircle2, Filter
} from 'lucide-react';

const COLORS = {
  primary: '#2484d8',
  primaryHover: '#5aa6e3',
  primaryLight: 'rgba(36, 132, 216, 0.15)',
  cardBg: 'rgba(15, 23, 42, 0.6)',
  cardBorder: 'rgba(255, 255, 255, 0.08)',
  textMain: '#f8fafc',
  textMuted: '#94a3b8',
  success: '#22c55e',
  successBg: 'rgba(34,197,94,0.1)',
  danger: '#ef4444',
  dangerBg: 'rgba(239,68,68,0.1)',
  warning: '#eab308',
};

const cardStyle = {
  background: COLORS.cardBg,
  backdropFilter: 'blur(20px)',
  border: `1px solid ${COLORS.cardBorder}`,
  borderRadius: '24px',
  overflow: 'hidden',
  boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
};

function EstadoBadge({ estado }: { estado: string }) {
  const map: Record<string, { label: string; color: string; bg: string; border: string }> = {
    PENDIENTE: { label: 'Pendiente', color: COLORS.warning, bg: 'rgba(234,179,8,0.1)', border: 'rgba(234,179,8,0.3)' },
    CANCELADO: { label: 'Cancelado', color: COLORS.danger, bg: COLORS.dangerBg, border: 'rgba(239,68,68,0.3)' },
    COMPLETADO: { label: 'Completado', color: COLORS.success, bg: COLORS.successBg, border: 'rgba(34,197,94,0.3)' },
  };
  const s = map[estado] || map.PENDIENTE;
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', padding: '0.3rem 0.85rem', background: s.bg, border: `1px solid ${s.border}`, borderRadius: 100, color: s.color, fontSize: '0.75rem', fontWeight: 800 }}>
      {estado === 'COMPLETADO' ? <CheckCircle2 size={13} /> : estado === 'CANCELADO' ? <XCircle size={13} /> : <Clock size={13} />}
      {s.label}
    </div>
  );
}

export default function CitasPage() {
  const [citas, setCitas] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [cancelando, setCancelando] = useState<number | null>(null);
  const [filtro, setFiltro] = useState<'todas' | 'proximas' | 'historial'>('todas');

  useEffect(() => {
    fetch('/api/citas')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          const mapData = data.map(c => {
            const d = new Date(c.fechaHora);
            return {
              id: c.id,
              fecha: d.toLocaleDateString('es-CL', { day: '2-digit', month: 'long', year: 'numeric' }),
              hora: d.toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit' }),
              doctor: c.doctor || 'Equipo Médico',
              especialidad: c.especialidad || 'Consulta General',
              hospital: c.hospital || 'Centro Médico Asignado',
              estado: 'PENDIENTE',
              tipo: 'CONSULTA',
            };
          });
          setCitas(mapData);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleCancelar = async (id: number) => {
    setCancelando(id);
    await new Promise(r => setTimeout(r, 700));
    setCitas(prev => prev.map(c => c.id === id ? { ...c, estado: 'CANCELADO' } : c));
    setCancelando(null);
  };

  const proximas = citas.filter(c => c.estado === 'PENDIENTE');
  const historico = citas.filter(c => c.estado !== 'PENDIENTE');
  const citasMostrar = filtro === 'proximas' ? proximas : filtro === 'historial' ? historico : citas;

  if (loading) return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '50vh', gap: '1rem', color: COLORS.textMuted }}>
      <div style={{ width: 44, height: 44, border: `4px solid rgba(255,255,255,0.1)`, borderTopColor: COLORS.primary, borderRadius: '50%', animation: 'spin 0.8s linear infinite' }}></div>
      <p style={{ fontWeight: 600 }}>Cargando tus citas...</p>
    </div>
  );

  return (
    <div style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>

      {/* ─── HEADER ─────────────────────────────────────────────── */}
      <div style={{
        ...cardStyle, padding: '2rem 2.5rem', marginBottom: '2rem',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem',
        position: 'relative',
      }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg, ${COLORS.success}, ${COLORS.primary}, #a855f7)` }} />
        <div>
          <div style={{ fontSize: '0.75rem', fontWeight: 800, color: COLORS.success, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.4rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <CalendarDays size={14} /> Portal de Citas
          </div>
          <h1 style={{ fontSize: '2rem', fontWeight: 900, color: '#fff', letterSpacing: '-0.02em' }}>Mis Citas Médicas</h1>
          <p style={{ color: COLORS.textMuted, fontSize: '0.95rem', marginTop: '0.3rem' }}>
            {citas.length > 0 ? `${proximas.length} próximas · ${historico.length} en historial` : 'Gestiona y consulta todas tus atenciones.'}
          </p>
        </div>

      </div>

      {/* ─── STATS STRIP ────────────────────────────────────────── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.25rem', marginBottom: '2rem' }}>
        {[
          { label: 'Próximas', value: proximas.length, color: COLORS.success, bg: COLORS.successBg, border: 'rgba(34,197,94,0.2)', icon: CalendarDays },
          { label: 'Total registros', value: citas.length, color: COLORS.primaryHover, bg: COLORS.primaryLight, border: 'rgba(36,132,216,0.2)', icon: Stethoscope },
          { label: 'Canceladas', value: historico.filter(c => c.estado === 'CANCELADO').length, color: COLORS.danger, bg: COLORS.dangerBg, border: 'rgba(239,68,68,0.2)', icon: XCircle },
        ].map((s, i) => {
          const Icon = s.icon;
          return (
            <div key={i} style={{ background: s.bg, border: `1px solid ${s.border}`, borderRadius: '18px', padding: '1.25rem 1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <Icon size={26} color={s.color} />
              <div>
                <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#fff', lineHeight: 1 }}>{s.value}</div>
                <div style={{ fontSize: '0.78rem', color: COLORS.textMuted, fontWeight: 600, marginTop: '0.2rem' }}>{s.label}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ─── FILTROS ────────────────────────────────────────────── */}
      <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
        {[
          { key: 'todas', label: 'Todas las citas' },
          { key: 'proximas', label: `Próximas (${proximas.length})` },
          { key: 'historial', label: `Historial (${historico.length})` },
        ].map(f => (
          <button
            key={f.key}
            onClick={() => setFiltro(f.key as any)}
            style={{
              padding: '0.6rem 1.25rem', borderRadius: '12px', border: 'none', cursor: 'pointer', fontWeight: 700, fontSize: '0.875rem', transition: 'all 0.2s',
              background: filtro === f.key ? COLORS.primary : 'rgba(15,23,42,0.7)',
              color: filtro === f.key ? '#fff' : COLORS.textMuted,
              backdropFilter: 'blur(10px)',
              boxShadow: filtro === f.key ? '0 6px 15px rgba(36,132,216,0.3)' : 'none',
            }}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* ─── LISTA DE CITAS ─────────────────────────────────────── */}
      {citasMostrar.length === 0 ? (
        <div style={{ ...cardStyle, padding: '4rem', textAlign: 'center' }}>
          <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'rgba(36,132,216,0.08)', border: `1px solid ${COLORS.cardBorder}`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
            <CalendarDays size={34} color={COLORS.textMuted} />
          </div>
          <p style={{ color: COLORS.textMuted, fontSize: '1.1rem', fontWeight: 600 }}>
            No hay citas en esta categoría.
          </p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {citasMostrar.map(cita => {
            const isPendiente = cita.estado === 'PENDIENTE';
            const isCancelado = cita.estado === 'CANCELADO';
            return (
              <div key={cita.id} style={{
                ...cardStyle, padding: 0,
                opacity: isCancelado ? 0.65 : 1,
                transition: 'all 0.2s',
              }}>
                {/* Franja lateral de color por estado */}
                <div style={{
                  position: 'absolute', display: 'none',
                }}></div>
                <div style={{ display: 'flex', alignItems: 'stretch', position: 'relative' }}>
                  {/* Stripe izquierda */}
                  <div style={{ width: 5, flexShrink: 0, background: isPendiente ? COLORS.success : isCancelado ? COLORS.danger : COLORS.primaryHover, borderRadius: '24px 0 0 24px' }} />

                  <div style={{ flex: 1, padding: '1.75rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem' }}>
                    <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
                      {/* Avatar ícono */}
                      <div style={{
                        width: 52, height: 52, borderRadius: '16px', flexShrink: 0, 
                        background: isPendiente ? 'rgba(34,197,94,0.12)' : isCancelado ? 'rgba(239,68,68,0.12)' : COLORS.primaryLight,
                        border: `1px solid ${isPendiente ? 'rgba(34,197,94,0.25)' : isCancelado ? 'rgba(239,68,68,0.25)' : 'rgba(36,132,216,0.25)'}`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                      }}>
                        <Stethoscope size={24} color={isPendiente ? COLORS.success : isCancelado ? COLORS.danger : COLORS.primaryHover} />
                      </div>

                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.4rem', flexWrap: 'wrap' }}>
                          <span style={{ fontSize: '1.15rem', fontWeight: 800, color: COLORS.textMain }}>{cita.especialidad}</span>
                          <EstadoBadge estado={cita.estado} />
                        </div>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', color: COLORS.textMuted, fontSize: '0.85rem', fontWeight: 600 }}>
                          <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                            <User size={14} color={COLORS.textMuted} /> {cita.doctor}
                          </span>
                          <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                            <MapPin size={14} color={COLORS.textMuted} /> {cita.hospital}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                      {/* Fecha/Hora */}
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#fff', fontWeight: 800, fontSize: '0.95rem', justifyContent: 'flex-end' }}>
                          <CalendarDays size={16} color={COLORS.primaryHover} /> {cita.fecha}
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: COLORS.textMuted, fontSize: '0.85rem', fontWeight: 600, marginTop: '0.25rem', justifyContent: 'flex-end' }}>
                          <Clock size={14} /> {cita.hora} hrs
                        </div>
                      </div>

                      {/* Botón Cancelar */}
                      {isPendiente && (
                        <button
                          onClick={() => handleCancelar(cita.id)}
                          disabled={cancelando === cita.id}
                          style={{
                            display: 'flex', alignItems: 'center', gap: '0.4rem',
                            padding: '0.65rem 1.25rem', borderRadius: '12px', border: 'none', cursor: 'pointer',
                            background: cancelando === cita.id ? 'rgba(239,68,68,0.05)' : 'rgba(239,68,68,0.1)',
                            color: COLORS.danger, fontWeight: 700, fontSize: '0.85rem',
                            border: `1px solid rgba(239,68,68,0.25)`,
                            transition: 'all 0.2s', flexShrink: 0,
                          }}
                        >
                          <XCircle size={16} />
                          {cancelando === cita.id ? 'Cancelando...' : 'Cancelar'}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
