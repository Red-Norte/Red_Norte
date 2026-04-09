import { cookies } from 'next/headers';
import { jwtVerify } from 'jose';
import {
  CalendarDays, Clock, Bell, MapPin, User, Stethoscope,
  CalendarCheck, ChevronRight, Activity, HeartPulse,
  Plus
} from 'lucide-react';
import Link from 'next/link';
import DashboardCard from '@/components/ui/DashboardCard';

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || 'rednorte-secret-key-change-in-production-2026'
);

const BACKEND = process.env.BACKEND_URL || 'http://127.0.0.1:8082';

const COLORS = {
  primary: '#2484d8',
  primaryHover: '#5aa6e3',
  primaryLight: 'rgba(36, 132, 216, 0.15)',
  cardBg: 'rgba(15, 23, 42, 0.6)',
  cardBorder: 'rgba(255, 255, 255, 0.08)',
  textMain: '#f8fafc',
  textMuted: '#94a3b8',
  success: '#22c55e',
};

export default async function PacienteDashboard() {
  const cookieStore = await cookies();
  const token = cookieStore.get('rednorte_token')?.value;
  let citas: any[] = [];
  let userNombre = 'Usuario';
  let userInitial = 'U';

  if (token) {
    try {
      const { payload } = await jwtVerify(token, JWT_SECRET);
      userNombre = (payload.nombre as string) || 'Usuario';
      userInitial = userNombre.charAt(0).toUpperCase();
      if (payload.usuarioId) {
        const res = await fetch(`${BACKEND}/api/citas`, {
          headers: { 'X-User-Id': String(payload.usuarioId) },
          cache: 'no-store',
        });
        if (res.ok) citas = await res.json();
      }
    } catch (e) {
      console.error('Dashboard JWT Error:', e);
    }
  }

  const cardStyle = {
    background: COLORS.cardBg,
    backdropFilter: 'blur(20px)',
    border: `1px solid ${COLORS.cardBorder}`,
    borderRadius: '24px',
    overflow: 'hidden',
    boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
  };

  const proximas = citas.slice(0, 3);
  const accesosRapidos = [
    { href: '/estado', icon: Clock, label: 'Lista de Espera', gradient: 'linear-gradient(135deg, #4c1d95, #a855f7)', glow: 'rgba(168,85,247,0.3)' },
    { href: '/disponibilidad', icon: Stethoscope, label: 'Buscar Horarios', gradient: 'linear-gradient(135deg, #0f766e, #14b8a6)', glow: 'rgba(20,184,166,0.3)' },
    { href: '/hospitales', icon: MapPin, label: 'Mis Hospitales', gradient: 'linear-gradient(135deg, #164e63, #06b6d4)', glow: 'rgba(6,182,212,0.3)' },
  ];

  return (
    <div style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>

      {/* ─── HEADER BIENVENIDA ─────────────────────────────────────── */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        flexWrap: 'wrap', gap: '1.5rem', marginBottom: '2.5rem',
        padding: '2rem 2.5rem',
        background: 'rgba(15, 23, 42, 0.5)',
        backdropFilter: 'blur(20px)',
        border: `1px solid ${COLORS.cardBorder}`,
        borderRadius: '28px',
        position: 'relative', overflow: 'hidden',
      }}>
        {/* Glow fondo */}
        <div style={{ position: 'absolute', top: '50%', left: '-10%', width: 300, height: 300, borderRadius: '50%', background: 'rgba(36,132,216,0.06)', filter: 'blur(60px)', pointerEvents: 'none', transform: 'translateY(-50%)' }} />
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg, ${COLORS.primary}, #38bdf8, #a855f7)` }} />

        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', position: 'relative' }}>
          <div style={{
            width: 60, height: 60, borderRadius: '20px', flexShrink: 0,
            background: 'linear-gradient(135deg, #1e3a8a, #2484d8)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', fontWeight: 900, fontSize: '1.5rem',
            boxShadow: '0 8px 20px rgba(36,132,216,0.35)',
          }}>
            {userInitial}
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', fontWeight: 800, color: COLORS.primaryHover, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.2rem' }}>
              Portal Paciente
            </div>
            <h1 style={{ fontSize: '1.8rem', fontWeight: 900, color: '#fff', letterSpacing: '-0.02em', lineHeight: 1.1 }}>
              Hola, <span style={{ color: COLORS.primaryHover }}>{userNombre}</span>
            </h1>
            <p style={{ color: COLORS.textMuted, fontSize: '0.9rem', fontWeight: 600, marginTop: '0.2rem' }}>
              Aquí tienes el resumen de tu salud en Red Norte.
            </p>
          </div>
        </div>

      </div>

      {/* ─── STATS ────────────────────────────────────────────────── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.25rem', marginBottom: '2.5rem' }}>
        {[
          { label: 'Próximas Citas', value: citas.length.toString(), icon: CalendarDays, color: '#38bdf8', glow: 'rgba(56,189,248,0.15)', gradient: 'linear-gradient(135deg, #1e3a8a, #2484d8)' },
          { label: 'En Lista de Espera', value: '0', icon: Clock, color: '#86efac', glow: 'rgba(134,239,172,0.15)', gradient: 'linear-gradient(135deg, #14532d, #22c55e)' },
          { label: 'Alertas Activas', value: '0', icon: Bell, color: '#f43f5e', glow: 'rgba(244,63,94,0.15)', gradient: 'linear-gradient(135deg, #881337, #f43f5e)' },
        ].map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} style={{
              ...cardStyle, padding: '1.75rem',
              display: 'flex', alignItems: 'center', gap: '1.25rem',
              position: 'relative'
            }}>
              <div style={{ position: 'absolute', bottom: -15, right: -15, width: 80, height: 80, borderRadius: '50%', background: stat.glow, filter: 'blur(20px)', pointerEvents: 'none' }} />
              <div style={{
                width: 54, height: 54, borderRadius: '16px', flexShrink: 0,
                background: stat.gradient,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: `0 8px 20px ${stat.glow}`,
              }}>
                <Icon size={26} color="white" />
              </div>
              <div>
                <div style={{ fontSize: '2rem', fontWeight: 900, color: '#fff', lineHeight: 1 }}>{stat.value}</div>
                <div style={{ fontSize: '0.78rem', color: COLORS.textMuted, fontWeight: 600, marginTop: '0.25rem' }}>{stat.label}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ─── LAYOUT PRINCIPAL (2 columnas) ─────────────────────────── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.6fr) minmax(0, 1fr)', gap: '1.75rem', alignItems: 'start' }}>

        {/* ─── CITAS PROGRAMADAS ─────────────────────────────── */}
        <div style={{ ...cardStyle }}>
          <div style={{ padding: '1.75rem', borderBottom: `1px solid ${COLORS.cardBorder}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <CalendarCheck size={22} color={COLORS.primaryHover} />
              <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: COLORS.textMain }}>Mis Citas Programadas</h3>
            </div>
            {citas.length > 0 && (
              <span style={{ padding: '0.25rem 0.75rem', background: COLORS.primaryLight, border: `1px solid rgba(36,132,216,0.3)`, borderRadius: 100, fontSize: '0.75rem', fontWeight: 800, color: COLORS.primaryHover }}>
                {citas.length} registros
              </span>
            )}
          </div>

          <div style={{ padding: '1.5rem' }}>
            {citas.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {proximas.map((cita) => (
                  <div key={cita.id} style={{
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    padding: '1.25rem', background: 'rgba(255,255,255,0.03)',
                    borderRadius: '16px', border: '1px solid rgba(255,255,255,0.06)',
                    gap: '1rem'
                  }}>
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                      <div style={{
                        width: 46, height: 46, borderRadius: '14px',
                        background: COLORS.primaryLight, border: `1px solid rgba(36,132,216,0.2)`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                      }}>
                        <Stethoscope size={20} color={COLORS.primaryHover} />
                      </div>
                      <div>
                        <div style={{ fontWeight: 800, color: COLORS.textMain, fontSize: '1rem', marginBottom: '0.2rem' }}>{cita.especialidad}</div>
                        <div style={{ fontSize: '0.8rem', color: COLORS.textMuted, display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                          <User size={12} /> {cita.doctor || 'Médico Asignado'}
                          <span style={{ opacity: 0.3 }}>·</span>
                          <MapPin size={12} /> {cita.hospital || 'Centro Hospitalario'}
                        </div>
                      </div>
                    </div>
                    <div style={{ textAlign: 'right', flexShrink: 0 }}>
                      <div style={{ fontWeight: 800, color: COLORS.textMain, fontSize: '0.9rem' }}>
                        {new Date(cita.fechaHora).toLocaleDateString('es-CL', { day: '2-digit', month: 'short' })}
                      </div>
                      <div style={{ fontSize: '0.8rem', color: COLORS.textMuted, marginTop: '0.1rem', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '0.3rem' }}>
                        <Clock size={12} /> {new Date(cita.fechaHora).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
                <div style={{ width: 70, height: 70, borderRadius: '50%', background: 'rgba(36,132,216,0.08)', border: `1px solid ${COLORS.cardBorder}`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem', }}>
                  <CalendarDays size={32} color={COLORS.textMuted} />
                </div>
                <p style={{ color: COLORS.textMuted, fontSize: '1rem', fontWeight: 600, marginBottom: '1.5rem' }}>
                  Aún no tienes citas agendadas.
                </p>
                <Link href="/paciente/agendar" style={{
                  display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                  background: 'linear-gradient(135deg, #1a66af, #2484d8)',
                  color: '#fff', fontWeight: 800, fontSize: '0.9rem',
                  padding: '0.75rem 1.5rem', borderRadius: '12px', textDecoration: 'none',
                  boxShadow: '0 6px 15px rgba(36,132,216,0.3)',
                }}>
                  <Plus size={16} /> Agendar primera cita
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* ─── ACCESOS RÁPIDOS ──────────────────────────────────── */}
        <div style={{ ...cardStyle }}>
          <div style={{ padding: '1.75rem', borderBottom: `1px solid ${COLORS.cardBorder}`, display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Activity size={22} color={COLORS.primaryHover} />
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: COLORS.textMain }}>Accesos Rápidos</h3>
          </div>
          <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
            {accesosRapidos.map((item, i) => {
              const Icon = item.icon;
              return (
                <Link key={i} href={item.href} style={{ textDecoration: 'none' }}>
                  <div style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    padding: '1rem 1.25rem', borderRadius: '16px',
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.06)',
                    transition: 'all 0.2s',
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <div style={{
                        width: 40, height: 40, borderRadius: '12px',
                        background: item.gradient, flexShrink: 0,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        boxShadow: `0 6px 14px ${item.glow}`,
                      }}>
                        <Icon size={18} color="white" />
                      </div>
                      <span style={{ fontWeight: 700, color: COLORS.textMain, fontSize: '0.95rem' }}>{item.label}</span>
                    </div>
                    <ChevronRight size={18} color={COLORS.textMuted} />
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Salud del día */}
          <div style={{ padding: '0 1.5rem 1.5rem' }}>
            <div style={{
              padding: '1.25rem', borderRadius: '16px',
              background: 'linear-gradient(135deg, rgba(34,197,94,0.08), rgba(20,184,166,0.08))',
              border: '1px solid rgba(34,197,94,0.15)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <HeartPulse size={18} color={COLORS.success} />
                <span style={{ fontSize: '0.75rem', fontWeight: 800, color: COLORS.success, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Consejo del día</span>
              </div>
              <p style={{ fontSize: '0.88rem', color: COLORS.textMuted, lineHeight: 1.5, margin: 0 }}>
                Recuerda hidratarte regularmente. En el norte de Chile las temperaturas pueden ser extremas. ¡Bebe al menos 2 litros de agua al día!
              </p>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
