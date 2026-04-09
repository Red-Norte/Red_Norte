import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: {
    template: '%s | RedNorteCL',
    default: 'RedNorteCL — Servicio de Salud Red Norte',
  },
  description: 'Plataforma de gestión de listas de espera del Servicio de Salud Red Norte, Chile.',
  keywords: ['salud', 'norte de chile', 'lista de espera', 'citas médicas', 'rednorte'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
