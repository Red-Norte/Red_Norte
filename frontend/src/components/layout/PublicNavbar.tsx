'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { HeartPulse, Menu, X, User } from 'lucide-react';
import { useState } from 'react';

const navLinks = [
  { href: '/disponibilidad', label: 'Disponibilidad' },
  { href: '/hospitales',     label: 'Hospitales' },
  { href: '/estado',         label: 'Mi Estado' },
  { href: '/agendar',        label: 'Agendar Hora' },
];

export default function PublicNavbar({ isLoggedIn = false }: { isLoggedIn?: boolean }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <nav className="public-navbar">
      <div style={{ maxWidth: 1280, margin: '0 auto', width: '100%', padding: '0 1.5rem', display: 'flex', alignItems: 'center', gap: '2rem' }}>
        {/* Logo */}
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', textDecoration: 'none' }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: 'linear-gradient(135deg, #1a66af, #2484d8)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <HeartPulse size={18} color="white" />
          </div>
          <div>
            <span style={{ fontSize: '0.9rem', fontWeight: 800, color: '#f1f5f9' }}>RedNorteCL</span>
            <span style={{ display: 'block', fontSize: '0.6rem', color: '#5aa6e3', fontWeight: 500, lineHeight: 1 }}>
              Servicio de Salud Red Norte
            </span>
          </div>
        </Link>

        {/* Links desktop */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', flex: 1 }}>
          {navLinks.map(({ href, label }) => (
            <Link key={href} href={href} style={{
              padding: '0.4rem 0.875rem',
              borderRadius: 8,
              fontSize: '0.8375rem',
              fontWeight: 500,
              color: pathname === href ? '#5aa6e3' : '#94a3b8',
              background: pathname === href ? 'rgba(26,102,175,0.12)' : 'transparent',
              textDecoration: 'none',
              transition: 'all 0.15s ease',
            }}>
              {label}
            </Link>
          ))}
        </div>

        {/* Acciones Condicionales */}
        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          {isLoggedIn ? (
            <Link href="/paciente/dashboard" className="btn-primary" style={{ padding: '0.5rem 1.25rem', fontSize: '0.8125rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              <User size={16} /> Mi Portal de Salud
            </Link>
          ) : (
            <>
              <Link href="/login" className="btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.8125rem' }}>
                Iniciar Sesión
              </Link>
              <Link href="/registro" className="btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.8125rem' }}>
                Registrarse
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
