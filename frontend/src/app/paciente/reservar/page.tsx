'use client';

import { useState } from 'react';
import { Stethoscope, Activity, FileDigit, Video, ActivitySquare, TestTube2, Syringe, Truck, BookOpen, Droplet } from 'lucide-react';
import ModuloConsultas from '@/components/features/disponibilidad/ModuloConsultas';
import ModuloDental from '@/components/features/disponibilidad/ModuloDental';
import ModuloGenericoMock from '@/components/features/disponibilidad/ModuloGenericoMock';

const categoriasMenu = [
  { id: 'consultas', titulo: 'Consultas Médicas', icon: Stethoscope, color: '#1a66af' },
  { id: 'dental', titulo: 'Dental', icon: Activity, color: '#2484d8' },
  { id: 'imagenes', titulo: 'Imágenes y Proced.', icon: FileDigit, color: '#0a2847' },
  { id: 'telemedicina', titulo: 'Telemedicina', icon: Video, color: '#15528c' },
  { id: 'kinesiologia', titulo: 'Kinesiología', icon: ActivitySquare, color: '#1a66af' },
  { id: 'laboratorio', titulo: 'Toma de Laboratorio', icon: TestTube2, color: '#2484d8' },
  { id: 'vacunatorio', titulo: 'Vacunatorio', icon: Syringe, color: '#0a2847' },
  { id: 'domicilio', titulo: 'Muestras a domicilio', icon: Truck, color: '#15528c' },
  { id: 'educacion', titulo: 'Educación de Salud', icon: BookOpen, color: '#2484d8' },
  { id: 'sangre', titulo: 'Donación de Sangre', icon: Droplet, color: '#1a66af' },
];

export default function ReservarPacientePage() {
  const [servicioSeleccionado, setServicioSeleccionado] = useState<string | null>(null);

  const handleVolver = () => setServicioSeleccionado(null);
  const servicio = categoriasMenu.find(c => c.id === servicioSeleccionado);

  return (
    <div className="animate-fade-in">
      <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#f1f5f9', marginBottom: '0.5rem' }}>
        Servicios Hospitalarios
      </h1>
      <p style={{ color: '#94a3b8', marginBottom: '2.5rem', fontSize: '1.125rem' }}>
        Explora y gestiona tus requerimientos en los diversos departamentos de Red Norte.
      </p>

      <div style={{ background: 'rgba(30, 41, 59, 0.4)', borderRadius: '28px', border: '1px solid rgba(255, 255, 255, 0.05)', padding: '1.5rem', boxShadow: '0 10px 40px rgba(0,0,0,0.2)' }}>
          {!servicioSeleccionado ? (
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))', 
              gap: '1.25rem',
            }}>
              {categoriasMenu.map(c => {
                const Icon = c.icon;
                return (
                  <button 
                    key={c.id} 
                    onClick={() => setServicioSeleccionado(c.id)}
                    className="glass-card"
                    style={{
                      background: c.color,
                      border: 'none',
                      padding: '1.75rem 1rem',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      minHeight: 150,
                      transition: 'all 0.3s ease'
                    }}
                    onMouseOver={(e) => {
                       e.currentTarget.style.transform = 'scale(1.02)';
                       e.currentTarget.style.filter = 'brightness(1.1)';
                    }}
                    onMouseOut={(e) => {
                       e.currentTarget.style.transform = 'scale(1)';
                       e.currentTarget.style.filter = 'brightness(1)';
                    }}
                  >
                    <div style={{ background: 'rgba(255,255,255,0.2)', padding: '0.85rem', borderRadius: '50%', marginBottom: '1rem' }}>
                      <Icon size={34} color="white" />
                    </div>
                    <span style={{ fontSize: '0.95rem', fontWeight: 700, color: 'white', textAlign: 'center' }}>
                      {c.titulo}
                    </span>
                  </button>
                )
              })}
            </div>
          ) : (
            <div key={servicioSeleccionado}>
               {servicioSeleccionado === 'consultas' && <ModuloConsultas onVolver={handleVolver} modoPaciente={true} />}
               {servicioSeleccionado === 'dental' && <ModuloDental onVolver={handleVolver} modoPaciente={true} />}
               {servicioSeleccionado !== 'consultas' && servicioSeleccionado !== 'dental' && (
                 <ModuloGenericoMock servicio={servicio} onVolver={handleVolver} modoPaciente={true} />
               )}
            </div>
          )}
      </div>
    </div>
  );
}
