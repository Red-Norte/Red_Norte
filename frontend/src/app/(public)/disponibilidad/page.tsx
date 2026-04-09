'use client';

import { useState } from 'react';
import { Stethoscope, Activity, FileDigit, Video, ActivitySquare, TestTube2, Syringe, Truck, BookOpen, Droplet, LayoutGrid } from 'lucide-react';
import ModuloConsultas from '@/components/features/disponibilidad/ModuloConsultas';
import ModuloDental from '@/components/features/disponibilidad/ModuloDental';
import ModuloGenericoMock from '@/components/features/disponibilidad/ModuloGenericoMock';

const COLORS = {
  primary: '#2484d8',
  primaryHover: '#5aa6e3',
  bgDark: '#0b1120',
  gridItemBg: 'rgba(15, 23, 42, 0.4)',
  gridItemBorder: 'rgba(255, 255, 255, 0.08)',
  textMain: '#f8fafc',
  textMuted: '#94a3b8',
};

const categoriasMenu = [
  { id: 'consultas', titulo: 'Consultas Médicas', icon: Stethoscope, customGradient: 'linear-gradient(135deg, #1e3a8a, #3b82f6)' },
  { id: 'dental', titulo: 'Especialidad Dental', icon: Activity, customGradient: 'linear-gradient(135deg, #0f766e, #14b8a6)' },
  { id: 'imagenes', titulo: 'Imágenes y Proced.', icon: FileDigit, customGradient: 'linear-gradient(135deg, #312e81, #6366f1)' },
  { id: 'telemedicina', titulo: 'Telemedicina', icon: Video, customGradient: 'linear-gradient(135deg, #0284c7, #38bdf8)' },
  { id: 'kinesiologia', titulo: 'Kinesiología', icon: ActivitySquare, customGradient: 'linear-gradient(135deg, #b45309, #f59e0b)' },
  { id: 'laboratorio', titulo: 'Toma de Laboratorio', icon: TestTube2, customGradient: 'linear-gradient(135deg, #9f1239, #f43f5e)' },
  { id: 'vacunatorio', titulo: 'Vacunatorio', icon: Syringe, customGradient: 'linear-gradient(135deg, #166534, #22c55e)' },
  { id: 'domicilio', titulo: 'Muestras a Domicilio', icon: Truck, customGradient: 'linear-gradient(135deg, #4c1d95, #8b5cf6)' },
  { id: 'educacion', titulo: 'Educación de Salud', icon: BookOpen, customGradient: 'linear-gradient(135deg, #0f766e, #2dd4bf)' },
  { id: 'sangre', titulo: 'Donación de Sangre', icon: Droplet, customGradient: 'linear-gradient(135deg, #991b1b, #ef4444)' },
];

export default function DisponibilidadPage() {
  const [servicioSeleccionado, setServicioSeleccionado] = useState<string | null>(null);

  if (!servicioSeleccionado) {
    return (
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '4rem 1.5rem', minHeight: 'calc(100vh - 72px)', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
        
        {/* Encabezado Premium */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div style={{
              width: 72, height: 72, borderRadius: '24px', margin: '0 auto 1.5rem auto',
              background: `linear-gradient(135deg, ${COLORS.primaryHover}, ${COLORS.primary})`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: `0 12px 40px rgba(36, 132, 216, 0.4)`,
          }}>
              <LayoutGrid size={34} color="white" />
          </div>
          <h1 style={{ fontSize: '2.8rem', fontWeight: 900, color: '#fff', marginBottom: '0.7rem', letterSpacing: '-0.03em', textTransform: 'uppercase' }}>
            ¿Qué servicio necesitas <span style={{ color: COLORS.primaryHover }}>agendar?</span>
          </h1>
          <p style={{ color: COLORS.textMuted, fontSize: '1.1rem', maxWidth: 600, margin: '0 auto', lineHeight: 1.6 }}>
            Explora todas nuestras categorías médicas y averigua la disponibilidad en tiempo real de profesionales e infraestructuras en nuestra red hospitalaria.
          </p>
        </div>

        {/* Grilla Avanzada Glassmorfismo */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', 
          gap: '1.5rem',
          justifyContent: 'center',
          animation: 'fade-in 0.5s ease-out'
        }}>
          {categoriasMenu.map(c => {
            const Icon = c.icon;
            return (
              <button 
                key={c.id} 
                onClick={() => setServicioSeleccionado(c.id)}
                style={{
                  background: COLORS.gridItemBg,
                  backdropFilter: 'blur(15px)',
                  borderRadius: '24px',
                  border: `1px solid ${COLORS.gridItemBorder}`,
                  padding: '2rem 1.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.3s cubic-bezier(0.2, 0.8, 0.2, 1)',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
                  minHeight: 180,
                  position: 'relative',
                  overflow: 'hidden'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px) scale(1.02)';
                  e.currentTarget.style.boxShadow = `0 20px 40px rgba(0,0,0,0.4)`;
                  e.currentTarget.style.border = `1px solid rgba(255,255,255,0.2)`;
                  // Hacemos que el fondo gradiente brille sutilmente
                  e.currentTarget.style.background = 'rgba(30, 41, 59, 0.7)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0) scale(1)';
                  e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.2)';
                  e.currentTarget.style.border = `1px solid ${COLORS.gridItemBorder}`;
                  e.currentTarget.style.background = COLORS.gridItemBg;
                }}
              >
                {/* Glow decorativo de fondo inherente a su color base */}
                <div style={{
                  position: 'absolute',
                  top: '-50%', left: '-50%',
                  width: '200%', height: '200%',
                  background: c.customGradient,
                  opacity: 0.05,
                  pointerEvents: 'none',
                  transition: 'opacity 0.3s'
                }}></div>

                <div style={{ 
                    background: c.customGradient, 
                    padding: '1rem', 
                    borderRadius: '20px', 
                    marginBottom: '1.25rem',
                    boxShadow: '0 8px 20px rgba(0,0,0,0.3), inset 0 2px 4px rgba(255,255,255,0.3)',
                    position: 'relative',
                    zIndex: 2
                }}>
                  <Icon size={36} color="white" strokeWidth={2.5} />
                </div>
                <span style={{ 
                    fontSize: '1rem', 
                    fontWeight: 800, 
                    color: COLORS.textMain, 
                    textAlign: 'center', 
                    lineHeight: 1.3,
                    position: 'relative',
                    zIndex: 2 
                }}>
                  {c.titulo}
                </span>
                <div style={{ position: 'relative', zIndex: 2, fontSize: '0.75rem', color: COLORS.primaryHover, marginTop: '0.75rem', fontWeight: 700, opacity: 0.8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Ver Horarios →
                </div>
              </button>
            )
          })}
        </div>
      </div>
    );
  }

  // ENRUTADOR REACTIVO FRONTAL
  const handleVolver = () => setServicioSeleccionado(null);
  const servicio = categoriasMenu.find(c => c.id === servicioSeleccionado);

  if (servicioSeleccionado === 'consultas') return <ModuloConsultas onVolver={handleVolver} />;
  if (servicioSeleccionado === 'dental') return <ModuloDental onVolver={handleVolver} />;
  
  return <ModuloGenericoMock servicio={servicio} onVolver={handleVolver} />;
}
