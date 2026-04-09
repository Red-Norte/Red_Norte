'use client';

import Link from 'next/link';
import { ChevronRight, ArrowRight } from 'lucide-react';

const servicios = [
  {
    icon: '🔍',
    title: 'Buscar Disponibilidad',
    desc: 'Consulta qué hospitales tienen horas disponibles en tu especialidad y fecha.',
    href: '/disponibilidad',
    gradient: 'linear-gradient(135deg, #1e3a8a, #2484d8)',
    color: '#38bdf8',
    glow: 'rgba(36,132,216,0.3)',
  },
  {
    icon: '📅',
    title: 'Agendar Hora',
    desc: 'Toma una hora médica disponible ingresando tu RUT. Rápido y sin filas.',
    href: '/agendar',
    gradient: 'linear-gradient(135deg, #14532d, #22c55e)',
    color: '#86efac',
    glow: 'rgba(34,197,94,0.3)',
  },
  {
    icon: '📋',
    title: 'Consultar Mi Estado',
    desc: 'Revisa el estado de tu solicitud en lista de espera con solo tu RUT.',
    href: '/estado',
    gradient: 'linear-gradient(135deg, #4c1d95, #a855f7)',
    color: '#d8b4fe',
    glow: 'rgba(168,85,247,0.3)',
  },
  {
    icon: '🏥',
    title: 'Establecimientos',
    desc: 'Encuentra ubicaciones, contactos y horarios de todos nuestros hospitales.',
    href: '/hospitales',
    gradient: 'linear-gradient(135deg, #164e63, #06b6d4)',
    color: '#67e8f9',
    glow: 'rgba(6,182,212,0.3)',
  },
];

export function ServiceCards() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.75rem' }}>
      {servicios.map((s, i) => (
        <Link key={i} href={s.href} style={{ textDecoration: 'none' }}>
          <div
            style={{
              background: 'rgba(15, 23, 42, 0.55)', backdropFilter: 'blur(16px)',
              border: '1px solid rgba(255,255,255,0.08)', borderRadius: '28px',
              padding: '2.25rem', height: '100%',
              transition: 'all 0.3s cubic-bezier(0.2, 0.8, 0.2, 1)',
              position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', gap: '1.25rem',
              boxShadow: '0 10px 30px rgba(0,0,0,0.2)', cursor: 'pointer',
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-6px)';
              (e.currentTarget as HTMLDivElement).style.boxShadow = `0 25px 50px ${s.glow}`;
              (e.currentTarget as HTMLDivElement).style.borderColor = `${s.color}50`;
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)';
              (e.currentTarget as HTMLDivElement).style.boxShadow = '0 10px 30px rgba(0,0,0,0.2)';
              (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(255,255,255,0.08)';
            }}
          >
            {/* Ambient glow patch */}
            <div style={{ position: 'absolute', top: -40, right: -40, width: 140, height: 140, borderRadius: '50%', background: s.glow, filter: 'blur(40px)', opacity: 0.5, pointerEvents: 'none' }} />

            {/* Icon */}
            <div style={{
              width: 60, height: 60, borderRadius: '20px',
              background: s.gradient,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: `0 8px 20px ${s.glow}`, position: 'relative', fontSize: '1.75rem'
            }}>
              {s.icon}
            </div>

            <div style={{ flex: 1 }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#f8fafc', marginBottom: '0.6rem' }}>{s.title}</h3>
              <p style={{ fontSize: '0.9rem', color: '#64748b', lineHeight: 1.65 }}>{s.desc}</p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: s.color, fontSize: '0.875rem', fontWeight: 800 }}>
              Acceder <ChevronRight size={16} />
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
