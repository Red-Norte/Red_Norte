'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, Building2, UserRound, Users,
  LogOut, ShieldCheck, ChevronRight,
  CalendarDays, ClipboardList, Stethoscope, HeartPulse, User, CalendarPlus
} from 'lucide-react';

export type Role = 'ADMIN' | 'DOCTOR' | 'PACIENTE';

interface SidebarProps {
  role: Role;
  nombre: string;
  especialidad?: string;
}

const configNav = {
  ADMIN: [
    { href: '/admin/dashboard',  label: 'Dashboard & KPIs', icon: LayoutDashboard },
    { href: '/admin/hospitales', label: 'Hospitales',       icon: Building2 },
    { href: '/admin/doctores',   label: 'Médicos',          icon: UserRound },
    { href: '/admin/usuarios',   label: 'Usuarios',         icon: Users },
  ],
  DOCTOR: [
    { href: '/doctor/dashboard', label: 'Calendario Hoy', icon: LayoutDashboard },
    { href: '/doctor/citas',     label: 'Mis Pacientes',  icon: CalendarDays },
    { href: '/doctor/historial', label: 'Historial',      icon: ClipboardList },
  ],
  PACIENTE: [
    { href: '/',                   label: 'Inicio Hospital',  icon: Building2 },
    { href: '/paciente/dashboard', label: 'Mi Dashboard',     icon: LayoutDashboard },
    { href: '/paciente/citas',     label: 'Mis Citas',        icon: CalendarDays },
    { href: '/paciente/agendar',   label: 'Nueva Cita',       icon: CalendarPlus },
    { href: '/paciente/perfil',    label: 'Mi Perfil',        icon: User },
  ]
};

const configUI = {
  ADMIN: {
    bg: 'linear-gradient(180deg, #0d0920 0%, #030d1a 100%)',
    logoBg: 'linear-gradient(135deg, #7c3aed, #a855f7)',
    LogoIcon: ShieldCheck,
    logoText: 'Panel Administrativo',
    logoColor: '#c084fc',
    userBg: 'linear-gradient(135deg, #7c3aed, #a855f7)',
    userSubtext: 'Administrador',
    activeBg: 'rgba(124,58,237,0.15)',
    activeColor: '#c084fc',
    activeBorder: 'rgba(192,132,252,0.3)',
    firstLetter: 'A'
  },
  DOCTOR: {
    bg: 'linear-gradient(180deg, #071e14 0%, #030d1a 100%)',
    logoBg: 'linear-gradient(135deg, #1a66af, #2484d8)',
    LogoIcon: Stethoscope,
    logoText: 'Panel Médico',
    logoColor: '#5aa6e3',
    userBg: 'linear-gradient(135deg, #0f3a63, #1a66af)',
    userSubtext: 'Médico',
    activeBg: 'rgba(26,102,175,0.15)',
    activeColor: '#5aa6e3',
    activeBorder: 'rgba(90,166,227,0.3)',
    firstLetter: 'D'
  },
  PACIENTE: {
    bg: 'var(--rn-bg-dark)',
    logoBg: 'linear-gradient(135deg, #22c55e, #15803d)',
    LogoIcon: HeartPulse,
    logoText: 'Portal Paciente',
    logoColor: '#22c55e',
    userBg: 'linear-gradient(135deg, #15803d, #22c55e)',
    userSubtext: 'Paciente',
    activeBg: 'rgba(34,197,94,0.15)',
    activeColor: '#22c55e',
    activeBorder: 'rgba(134,239,172,0.3)',
    firstLetter: 'P'
  }
};

export default function SidebarDinamico({ role, nombre, especialidad }: SidebarProps) {
  const pathname = usePathname();
  const navItems = configNav[role];
  const ui = configUI[role];
  const Logo = ui.LogoIcon;

  async function handleLogout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    window.location.href = '/login';
  }

  return (
    <aside className="sidebar" style={{ background: ui.bg }}>
      {/* Sección Logo Branding */}
      <div style={{ padding: '1.5rem 1.25rem', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: ui.logoBg,
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            <Logo size={18} color="white" />
          </div>
          <div>
            <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#f1f5f9' }}>RedNorteCL</div>
            <div style={{ fontSize: '0.65rem', color: ui.logoColor, fontWeight: 500 }}>{ui.logoText}</div>
          </div>
        </div>
      </div>

      {/* Menú Usuario Inteligente */}
      <div style={{ padding: '1rem 1.25rem', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            width: 36, height: 36, borderRadius: '50%',
            background: ui.userBg,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '0.875rem', fontWeight: 700, color: 'white'
          }}>
            {nombre?.charAt(0)?.toUpperCase() || ui.firstLetter}
          </div>
          <div>
            <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#f1f5f9' }}>
              {role === 'DOCTOR' ? `Dr. ${nombre}` : nombre}
            </div>
            <div style={{ fontSize: '0.7rem', color: ui.logoColor }}>
              {role === 'DOCTOR' ? (especialidad || ui.userSubtext) : ui.userSubtext}
            </div>
          </div>
        </div>
      </div>

      {/* Enrutador Lateral */}
      <nav style={{ flex: 1, padding: '1rem 0', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
        {navItems.map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href || (href !== '/' && pathname.startsWith(href));
          return (
            <Link key={href} href={href}
              className={`sidebar-nav-item ${isActive ? 'active' : ''}`}
              style={isActive ? { borderColor: ui.activeBorder, background: ui.activeBg, color: ui.activeColor } : {}}
            >
              <Icon size={17} />
              <span style={{ flex: 1 }}>{label}</span>
              {isActive && <ChevronRight size={14} />}
            </Link>
          );
        })}
      </nav>

      {/* Cierre de Sesión Seguro */}
      <div style={{ padding: '1rem', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <button onClick={handleLogout} className="sidebar-nav-item" style={{ width: '100%', cursor: 'pointer', background: 'none', border: 'none' }}>
          <LogOut size={17} />
          <span>Cerrar sesión</span>
        </button>
      </div>
    </aside>
  );
}
