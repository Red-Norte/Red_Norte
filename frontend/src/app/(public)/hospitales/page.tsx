import { Building2, MapPin, Phone, Clock, ArrowRight, Activity, Ambulance } from 'lucide-react';
import Image from 'next/image';

const hospitales = [
  {
    id: 1,
    nombre: 'Hospital Regional Dr. Ernesto Torres Galdames',
    ciudad: 'Iquique',
    direccion: 'Avenida Héroes de la Concepción 502',
    telefono: '+56 57 240 5000',
    descripcion: 'Centro asistencial de alta complejidad y de referencia para toda la región de Tarapacá. Cuenta con helipuerto y equipos de punta.',
    tipo: 'Alta Complejidad',
    camas: 480,
    imagen: '/images/iquique.png',
  },
  {
    id: 2,
    nombre: 'Hospital Regional Dr. Juan Noé Crevani',
    ciudad: 'Arica',
    direccion: '18 de Septiembre 1000',
    telefono: '+56 58 220 4000',
    descripcion: 'Principal recinto hospitalario de la región de Arica y Parinacota, especialista en traumas severos y cuidado intensivo.',
    tipo: 'Alta Complejidad',
    camas: 350,
    imagen: '/images/arica.png',
  },
  {
    id: 3,
    nombre: 'Hospital Dr. Carlos Cisternas',
    ciudad: 'Calama',
    direccion: 'Avenida Grau 1100',
    telefono: '+56 55 259 9000',
    descripcion: 'Innovador centro de salud adaptado a la altura geográfica. Preparado para emergencias mineras y accidentes complejos.',
    tipo: 'Mediana Complejidad',
    camas: 210,
    imagen: '/images/calama.png',
  },
];

export default function HospitalesPage() {
  return (
    <div>
      {/* Hero Rediseñado */}
      <section style={{
        position: 'relative',
        padding: '5rem 1.5rem',
        overflow: 'hidden',
        background: 'linear-gradient(to bottom, rgba(3,13,26,1) 0%, rgba(6,26,51,0.5) 100%)',
        borderBottom: '1px solid rgba(255,255,255,0.05)'
      }}>
        {/* Abstract background blobs */}
        <div style={{ position: 'absolute', top: -100, right: 0, width: 600, height: 600, background: 'radial-gradient(circle, rgba(36,132,216,0.1) 0%, transparent 70%)', filter: 'blur(50px)' }} />
        <div style={{ position: 'absolute', bottom: -50, left: -100, width: 400, height: 400, background: 'radial-gradient(circle, rgba(34,197,94,0.05) 0%, transparent 70%)', filter: 'blur(40px)' }} />
        
        <div style={{ maxWidth: 1280, margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 10 }}>
          <div style={{ display: 'inline-flex', padding: '0.5rem', background: 'rgba(255,255,255,0.05)', borderRadius: '50%', marginBottom: '1.5rem', border: '1px solid rgba(255,255,255,0.1)' }}>
            <Building2 size={32} color="#5aa6e3" />
          </div>
          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, color: '#f1f5f9', marginBottom: '1rem', letterSpacing: '-0.02em' }}>
            Nuestra Red Asistencial
          </h1>
          <p style={{ color: '#94a3b8', maxWidth: 640, margin: '0 auto', fontSize: '1.125rem', lineHeight: 1.6 }}>
            El Servicio de Salud Red Norte despliega infraestructura de vanguardia y especialistas altamente capacitados para velar por tu bienestar, desde Arica hasta la Antofagasta profunda.
          </p>
        </div>
      </section>

      {/* Listado Tarjetas Premium */}
      <section style={{ padding: '4rem 1.5rem', maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
          {hospitales.map((h, i) => (
            <div key={h.id} className="glass-card" style={{
              display: 'flex', 
              flexDirection: i % 2 === 0 ? 'row' : 'row-reverse',
              overflow: 'hidden', 
              borderRadius: 24,
              border: '1px solid rgba(90,166,227,0.15)',
              padding: 0
            }}>
              
              {/* Imagen Fotográfica (Left/Right) */}
              <div style={{ flex: '1 1 50%', position: 'relative', minHeight: 380, background: '#000' }}>
                <Image 
                  src={h.imagen}
                  alt={h.nombre}
                  fill
                  style={{ objectFit: 'cover', opacity: 0.9 }}
                />
                {/* Gradient overlay to blend with content */}
                <div style={{ 
                  position: 'absolute', 
                  inset: 0, 
                  background: i % 2 === 0 ? 'linear-gradient(to right, transparent, rgba(6,26,51,1))' : 'linear-gradient(to left, transparent, rgba(6,26,51,1))' 
                }} />
                
                {/* Badge flotante sobre la imagen */}
                <div style={{ position: 'absolute', top: 20, left: i % 2 === 0 ? 20 : 'auto', right: i % 2 !== 0 ? 20 : 'auto', background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(10px)', padding: '0.5rem 1rem', borderRadius: 999, display: 'flex', alignItems: 'center', gap: '0.5rem', border: '1px solid rgba(255,255,255,0.1)' }}>
                  <Activity size={14} color="#22c55e" />
                  <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#fff' }}>Operativo 24/7</span>
                </div>
              </div>

              {/* Contenido / Info */}
              <div style={{ flex: '1 1 50%', padding: '3rem', display: 'flex', flexDirection: 'column', justifyContent: 'center', background: 'rgba(6,26,51,0.7)' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: '#5aa6e3', fontSize: '0.8125rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1rem' }}>
                  <Ambulance size={16} />
                  {h.tipo}
                </div>
                
                <h2 style={{ fontSize: '1.875rem', fontWeight: 800, color: '#f1f5f9', marginBottom: '1.25rem', lineHeight: 1.2 }}>
                  {h.nombre}
                </h2>
                
                <p style={{ color: '#94a3b8', fontSize: '1rem', lineHeight: 1.6, marginBottom: '2rem' }}>
                  {h.descripcion}
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
                  <div style={{ display: 'flex', gap: '0.75rem' }}>
                    <div style={{ background: 'rgba(36,132,216,0.1)', padding: '0.5rem', borderRadius: 8, height: 'fit-content' }}>
                      <MapPin size={18} color="#5aa6e3" />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase' }}>Ubicación</div>
                      <div style={{ fontSize: '0.9rem', color: '#f1f5f9' }}>{h.direccion}, {h.ciudad}</div>
                    </div>
                  </div>
                  
                  <div style={{ display: 'flex', gap: '0.75rem' }}>
                    <div style={{ background: 'rgba(36,132,216,0.1)', padding: '0.5rem', borderRadius: 8, height: 'fit-content' }}>
                      <Phone size={18} color="#5aa6e3" />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase' }}>Urgencias</div>
                      <div style={{ fontSize: '0.9rem', color: '#f1f5f9' }}>{h.telefono}</div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '0.75rem' }}>
                    <div style={{ background: 'rgba(36,132,216,0.1)', padding: '0.5rem', borderRadius: 8, height: 'fit-content' }}>
                      <Clock size={18} color="#5aa6e3" />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase' }}>Horario visitas</div>
                      <div style={{ fontSize: '0.9rem', color: '#f1f5f9' }}>12:00 - 18:00 hrs</div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '0.75rem' }}>
                    <div style={{ background: 'rgba(36,132,216,0.1)', padding: '0.5rem', borderRadius: 8, height: 'fit-content' }}>
                      <Activity size={18} color="#5aa6e3" />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase' }}>Dotación Base</div>
                      <div style={{ fontSize: '0.9rem', color: '#f1f5f9' }}>{h.camas} Camas UCI/UTI</div>
                    </div>
                  </div>
                </div>

                <div style={{ marginTop: 'auto', display: 'flex', gap: '1rem' }}>
                  <button className="btn-secondary" style={{ padding: '0.6rem 1.25rem', width: 'fit-content' }}>
                    Ir a Mapa <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
