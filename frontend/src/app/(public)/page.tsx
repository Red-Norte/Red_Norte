import Link from 'next/link';
import Image from 'next/image';
import {
  Search, CalendarCheck, ClipboardList, Building2,
  AlertTriangle, Info, ArrowRight, HeartPulse,
  Shield, Clock, Users, Activity, Star
} from 'lucide-react';
import type { Metadata } from 'next';
import { ServiceCards } from './_components/ServiceCards';

export const metadata: Metadata = {
  title: 'Inicio | RedNorteCL — Servicio de Salud Red Norte',
  description: 'Accede a horas médicas, consulta tu lista de espera y encuentra establecimientos del Servicio de Salud Red Norte de Chile.',
};

const alertas = [
  { id: 1, tipo: 'WARNING', titulo: 'Uso obligatorio de mascarilla', mensaje: 'En todos los establecimientos del Servicio de Salud Red Norte es obligatorio el uso de mascarilla. Gracias por colaborar.', activa: true },
];

const stats = [
  { label: 'Hospitales activos',          value: '12',    icon: Building2,  color: '#38bdf8', glow: 'rgba(56,189,248,0.2)' },
  { label: 'Pacientes atendidos hoy',     value: '1.247', icon: Users,      color: '#86efac', glow: 'rgba(134,239,172,0.2)' },
  { label: 'Especialidades disponibles',  value: '34',    icon: HeartPulse, color: '#c084fc', glow: 'rgba(192,132,252,0.2)' },
  { label: 'Tiempo promedio de espera',   value: '4 días',icon: Clock,      color: '#fde047', glow: 'rgba(253,224,71,0.2)'  },
];

const bienestar = [
  {
    icon: Shield,
    title: 'Campaña de Invierno',
    desc: 'Ya estamos vacunando contra la Influenza y el Covid-19 en todos nuestros CESFAM de la región.',
    color: '#38bdf8', glow: 'rgba(56,189,248,0.15)', stripe: '#38bdf8',
  },
  {
    icon: Activity,
    title: 'Prevención Cardiovascular',
    desc: 'Realizar al menos 30 minutos de caminata diaria reduce significativamente los riesgos de hipertensión.',
    color: '#86efac', glow: 'rgba(134,239,172,0.15)', stripe: '#22c55e',
  },
  {
    icon: Info,
    title: 'Cuidados por el sol',
    desc: 'Debido a las altas temperaturas en la zona norte, te recordamos hidratarte y evitar la exposición al sol.',
    color: '#fde047', glow: 'rgba(253,224,71,0.15)', stripe: '#eab308',
  },
];

export default function LandingPage() {
  return (
    <div style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>

      {/* ─── HERO ─────────────────────────────────────────────────────── */}
      <section style={{
        position: 'relative', minHeight: 'calc(100vh - 72px)',
        display: 'flex', alignItems: 'center', overflow: 'hidden',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
      }}>
        <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
          <Image src="/images/medicos_bg.png" alt="Médicos de Servicio Red Norte" fill
            style={{ objectFit: 'cover', objectPosition: 'center' }} priority />
        </div>
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(3,13,26,0.6)', zIndex: 1 }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(3,13,26,0.98) 0%, rgba(3,13,26,0.2) 100%)', zIndex: 1 }} />
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 20% 50%, rgba(36,132,216,0.25) 0%, transparent 55%)', zIndex: 1 }} />
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 80% 20%, rgba(168,85,247,0.1) 0%, transparent 50%)', zIndex: 1 }} />
        <div style={{ position:'absolute', top:'15%', left:'42%', width:320, height:320, borderRadius:'50%', background:'rgba(36,132,216,0.08)', filter:'blur(60px)', zIndex:2, pointerEvents:'none' }} />
        <div style={{ position:'absolute', bottom:'20%', left:'35%', width:200, height:200, borderRadius:'50%', background:'rgba(168,85,247,0.07)', filter:'blur(50px)', zIndex:2, pointerEvents:'none' }} />

        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '4rem 1.5rem', width: '100%', position: 'relative', zIndex: 10 }}>
          <div style={{ maxWidth: 700 }}>

            {alertas.length > 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem', marginBottom: '3rem' }}>
                {alertas.map(a => (
                  <div key={a.id} style={{
                    display: 'flex', alignItems: 'flex-start', gap: '0.75rem',
                    background: 'rgba(234,179,8,0.08)', border: '1px solid rgba(234,179,8,0.25)',
                    borderRadius: '14px', padding: '1rem 1.25rem', backdropFilter: 'blur(10px)',
                  }}>
                    <AlertTriangle size={16} color="#fde047" style={{ flexShrink: 0, marginTop: 2 }} />
                    <div>
                      <strong style={{ fontSize: '0.82rem', fontWeight: 800, color: '#fde047' }}>{a.titulo}: </strong>
                      <span style={{ fontSize: '0.82rem', color: '#e2e8f0' }}>{a.mensaje}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.75rem',
              background: 'rgba(36,132,216,0.12)', border: '1px solid rgba(56,189,248,0.25)',
              borderRadius: 999, padding: '0.4rem 1rem',
              color: '#38bdf8', fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em'
            }}>
              <Star size={13} /> Portal Oficial del Servicio de Salud
            </div>

            <h1 style={{
              fontSize: 'clamp(3rem, 6vw, 5.5rem)', fontWeight: 900, color: '#ffffff',
              lineHeight: 1.1, marginBottom: '1.75rem', letterSpacing: '-0.04em',
              textShadow: '0 4px 30px rgba(0,0,0,0.6)'
            }}>
              Servicio de Salud<br />
              <span style={{
                background: 'linear-gradient(135deg, #7dd3fc, #38bdf8, #818cf8)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              }}>
                Red Norte
              </span>
            </h1>

            <p style={{ fontSize: '1.2rem', color: '#cbd5e1', lineHeight: 1.75, marginBottom: '2.75rem', maxWidth: 560 }}>
              Bienvenido al portal hospitalario de la región norte de Chile. Consulta disponibilidad, agenda tu atención y revisa tu lista de espera.
            </p>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link href="/disponibilidad" style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                background: 'linear-gradient(135deg, #1a66af, #2484d8)',
                color: '#fff', fontWeight: 800, fontSize: '1rem',
                padding: '1.1rem 2.2rem', borderRadius: '16px', textDecoration: 'none',
                boxShadow: '0 12px 30px rgba(26,102,175,0.45)',
              }}>
                <Search size={20} /> Buscar Servicio Médico
              </Link>
              <Link href="/estado" style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                background: 'rgba(255,255,255,0.07)', backdropFilter: 'blur(12px)',
                border: '1px solid rgba(255,255,255,0.18)',
                color: '#e2e8f0', fontWeight: 700, fontSize: '1rem',
                padding: '1.1rem 2.2rem', borderRadius: '16px', textDecoration: 'none',
              }}>
                <ClipboardList size={20} /> Portal del Paciente
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* ─── STATS ────────────────────────────────────────────────────── */}
      <section style={{ padding: '3rem 1.5rem', background: 'rgba(3, 13, 26, 0.8)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem' }}>
            {stats.map((s, i) => {
              const Icon = s.icon;
              return (
                <div key={i} style={{
                  display: 'flex', alignItems: 'center', gap: '1.25rem',
                  background: 'rgba(15, 23, 42, 0.7)', backdropFilter: 'blur(12px)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  borderRadius: '20px', padding: '1.5rem',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
                  position: 'relative', overflow: 'hidden'
                }}>
                  <div style={{ position: 'absolute', bottom: -20, right: -20, width: 80, height: 80, borderRadius: '50%', background: s.glow, filter: 'blur(20px)', pointerEvents: 'none' }} />
                  <div style={{
                    width: 52, height: 52, borderRadius: '16px', flexShrink: 0,
                    background: s.glow, border: `1px solid ${s.color}40`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Icon size={26} color={s.color} />
                  </div>
                  <div>
                    <div style={{ fontSize: '1.75rem', fontWeight: 900, color: '#f8fafc', lineHeight: 1 }}>{s.value}</div>
                    <div style={{ fontSize: '0.78rem', color: '#64748b', fontWeight: 600, marginTop: '0.3rem' }}>{s.label}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── SERVICIOS (Client Component) ─────────────────────────────── */}
      <section style={{ padding: '6rem 1.5rem' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#38bdf8', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1rem' }}>
              Servicios Digitales
            </div>
            <h2 style={{ fontSize: '2.8rem', fontWeight: 900, color: '#f8fafc', marginBottom: '1rem', letterSpacing: '-0.03em' }}>
              ¿Qué necesitas hacer <span style={{ color: '#38bdf8' }}>hoy?</span>
            </h2>
            <p style={{ color: '#64748b', fontSize: '1.1rem', maxWidth: 550, margin: '0 auto', lineHeight: 1.6 }}>
              Accede a todos los servicios del Servicio de Salud Red Norte desde cualquier lugar.
            </p>
          </div>
          <ServiceCards />
        </div>
      </section>

      {/* ─── BIENESTAR ────────────────────────────────────────────────── */}
      <section style={{ padding: '4rem 1.5rem', background: 'rgba(6,26,51,0.4)', borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2.5rem' }}>
            <HeartPulse size={28} color="#f43f5e" style={{ filter: 'drop-shadow(0 0 8px rgba(244,63,94,0.5))' }} />
            <h2 style={{ fontSize: '2rem', fontWeight: 900, color: '#f8fafc' }}>Cuidado y Bienestar</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
            {bienestar.map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} style={{
                  background: 'rgba(15,23,42,0.55)', backdropFilter: 'blur(16px)',
                  border: '1px solid rgba(255,255,255,0.07)', borderRadius: '24px',
                  padding: 0, overflow: 'hidden', boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
                }}>
                  <div style={{ height: 4, background: item.stripe }} />
                  <div style={{ padding: '1.75rem', display: 'flex', gap: '1.25rem', alignItems: 'flex-start' }}>
                    <div style={{
                      width: 52, height: 52, borderRadius: '16px', flexShrink: 0,
                      background: item.glow, border: `1px solid ${item.color}33`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <Icon size={26} color={item.color} />
                    </div>
                    <div>
                      <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#f8fafc', marginBottom: '0.5rem' }}>{item.title}</h3>
                      <p style={{ color: '#94a3b8', fontSize: '0.9rem', lineHeight: 1.6 }}>{item.desc}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── CTA LOGIN ────────────────────────────────────────────────── */}
      <section style={{ padding: '5rem 1.5rem' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{
            background: 'linear-gradient(135deg, rgba(26,102,175,0.18), rgba(10,40,71,0.45))',
            border: '1px solid rgba(56,189,248,0.18)',
            borderRadius: '32px', padding: '4rem 3rem',
            display: 'flex', flexWrap: 'wrap', gap: '2.5rem',
            alignItems: 'center', justifyContent: 'space-between',
            position: 'relative', overflow: 'hidden', backdropFilter: 'blur(20px)',
            boxShadow: '0 20px 50px rgba(0,0,0,0.3)',
          }}>
            <div style={{ position:'absolute', inset:0, background:'radial-gradient(ellipse at 80% 50%, rgba(36,132,216,0.12) 0%, transparent 60%)', pointerEvents:'none' }} />
            <div style={{ position:'relative' }}>
              <div style={{ fontSize:'0.75rem', fontWeight:800, color:'#38bdf8', textTransform:'uppercase', letterSpacing:'0.07em', marginBottom:'0.75rem' }}>
                Portal Paciente — Exclusivo
              </div>
              <h2 style={{ fontSize: '2.2rem', fontWeight: 900, color: '#f8fafc', marginBottom: '0.75rem', letterSpacing:'-0.02em' }}>
                ¿Tienes cuenta de paciente?
              </h2>
              <p style={{ color: '#94a3b8', maxWidth: 520, lineHeight: 1.7, fontSize:'1.05rem' }}>
                Inicia sesión para ver tus citas agendadas, notificaciones de lista de espera y gestionar tu perfil médico personal.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', position:'relative' }}>
              <Link href="/registro" style={{
                display:'inline-flex', alignItems:'center', gap:'0.5rem',
                background:'rgba(255,255,255,0.08)', border:'1px solid rgba(255,255,255,0.18)',
                color:'#e2e8f0', fontWeight:700, fontSize:'1rem',
                padding:'1rem 1.75rem', borderRadius:'16px', textDecoration:'none',
                backdropFilter:'blur(10px)',
              }}>
                Crear cuenta
              </Link>
              <Link href="/login" style={{
                display:'inline-flex', alignItems:'center', gap:'0.5rem',
                background:'linear-gradient(135deg, #1a66af, #2484d8)',
                color:'#fff', fontWeight:800, fontSize:'1rem',
                padding:'1rem 1.75rem', borderRadius:'16px', textDecoration:'none',
                boxShadow:'0 10px 25px rgba(36,132,216,0.4)',
              }}>
                Iniciar sesión <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ───────────────────────────────────────────────────── */}
      <footer style={{
        background: 'rgba(4, 14, 28, 0.95)',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        padding: '2.5rem 1.5rem',
      }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <HeartPulse size={18} color="#f43f5e" />
            <span style={{ fontSize: '0.85rem', color: '#475569', fontWeight: 600 }}>
              © 2026 Servicio de Salud Red Norte · Sistema RedNorteCL
            </span>
          </div>
          <div style={{ display: 'flex', gap: '2rem' }}>
            {['Privacidad', 'Accesibilidad', 'Contacto'].map(l => (
              <a key={l} href="#" style={{ fontSize: '0.85rem', color: '#475569', textDecoration: 'none', fontWeight: 600 }}>{l}</a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
