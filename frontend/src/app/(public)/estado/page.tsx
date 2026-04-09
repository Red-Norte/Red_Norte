'use client';

import { useState } from 'react';
import { Search, ClipboardList, CheckCircle2, AlertTriangle, Clock, User, Building2, ChevronRight, Activity } from 'lucide-react';

const COLORS = {
  primary: '#8b5cf6', // Purple hue for waiting list
  primaryHover: '#a78bfa',
  primaryLight: 'rgba(139, 92, 246, 0.15)',
  bgDark: '#0b1120',
  cardBg: 'rgba(15, 23, 42, 0.65)',
  cardBorder: 'rgba(255, 255, 255, 0.08)',
  textMain: '#f8fafc',
  textMuted: '#94a3b8',
  success: '#22c55e',
  warning: '#eab308',
  danger: '#ef4444'
};

export default function EstadoPage() {
  const [rut, setRut] = useState('');
  const [loading, setLoading] = useState(false);
  const [resultado, setResultado] = useState<any | null>(null);
  const [error, setError] = useState('');
  const [isHoveredBtn, setIsHoveredBtn] = useState(false);

  const handleSearch = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResultado(null);

    if (!/^[0-9]+-[0-9kK]{1}$/.test(rut)) {
        setError("Formato de RUT inválido. Por favor, usa el formato Ej: 12345678-9");
        setLoading(false);
        return;
    }

    try {
        await new Promise(r => setTimeout(r, 1200));
        
        if (rut === "11111111-1") {
            setResultado(null);
            setError("No existen registros pendientes en lista de espera asociados a este RUT en la Red Norte.");
        } else {
            setResultado({
                paciente: "Pillin Loco",
                rut: rut,
                solicitudes: [
                    { id: 1, especialidad: "Traumatología General", fechaIngreso: "2025-11-20", estado: "EN_ESPERA", hospital: "Hospital Regional de Iquique", prioridad: "MEDIA" },
                    { id: 2, especialidad: "Cardiología Intervencionista", fechaIngreso: "2026-03-05", estado: "ATENDIDO", hospital: "Hospital Dr. Juan Noé Crevani", prioridad: "ALTA" }
                ]
            });
        }
    } catch (err: any) {
        setError("Error de conexión. El sistema central no responde en este momento.");
    } finally {
        setLoading(false);
    }
  };

  const mapEstado = (estado: string) => {
      if (estado === 'EN_ESPERA') return (
         <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', padding: '0.4rem 1rem', background: 'rgba(234, 179, 8, 0.1)', border: `1px solid rgba(234, 179, 8, 0.3)`, borderRadius: '100px', color: COLORS.warning, fontSize: '0.75rem', fontWeight: 800 }}>
             <Clock size={14} /> EN REVISIÓN 
         </div>
      );
      if (estado === 'ATENDIDO') return (
         <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', padding: '0.4rem 1rem', background: 'rgba(34, 197, 94, 0.1)', border: `1px solid rgba(34, 197, 94, 0.3)`, borderRadius: '100px', color: COLORS.success, fontSize: '0.75rem', fontWeight: 800 }}>
             <CheckCircle2 size={14} /> FINALIZADO
         </div>
      );
      return <span className="badge badge-cancelado">{estado}</span>;
  }

  const cardStyle = {
    background: COLORS.cardBg,
    backdropFilter: 'blur(25px)',
    border: `1px solid ${COLORS.cardBorder}`,
    borderRadius: '24px',
    boxShadow: '0 15px 35px rgba(0,0,0,0.3)',
    overflow: 'hidden',
    position: 'relative' as const
  };

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '4rem 1.5rem', minHeight: 'calc(100vh - 72px)', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      
      {/* Header Impactante */}
      <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
        <div style={{
            width: 72, height: 72, borderRadius: '24px', margin: '0 auto 1.5rem auto',
            background: `linear-gradient(135deg, ${COLORS.primaryHover}, ${COLORS.primary})`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: `0 12px 40px rgba(139, 92, 246, 0.4)`,
            transform: 'rotate(-5deg)'
        }}>
            <ClipboardList size={34} color="white" style={{ transform: 'rotate(5deg)' }} />
        </div>
        <h1 style={{ fontSize: '2.8rem', fontWeight: 900, color: '#fff', marginBottom: '0.7rem', letterSpacing: '-0.03em' }}>
          Consultar status de <span style={{ color: COLORS.primaryHover }}>espera</span>
        </h1>
        <p style={{ color: COLORS.textMuted, fontSize: '1.1rem', maxWidth: 600, margin: '0 auto', lineHeight: 1.6 }}>
          Accede a tu posición actual, historial y prioridades en las listas de espera de los hospitales del Servicio de Salud.
        </p>
      </div>

      {/* Buscador Principal */}
      <div style={{ ...cardStyle, padding: '2.5rem', marginBottom: '2.5rem' }}>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg, transparent, ${COLORS.primary}, transparent)` }}></div>
          
          <form onSubmit={handleSearch} style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) auto', gap: '1.5rem', alignItems: 'end' }}>
             <div style={{ position: 'relative' }}>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 800, color: COLORS.textMuted, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.6rem', marginLeft: '0.5rem' }}>
                  Identificación (RUT)
                </label>
                <div style={{ position: 'relative' }}>
                   <User size={18} color={COLORS.primary} style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)' }} />
                   <input 
                       type="text" 
                       value={rut}
                       onChange={(e) => setRut(e.target.value)}
                       placeholder="Ej: 12345678-9" 
                       required
                       style={{
                         width: '100%', padding: '1rem 1.2rem 1rem 3rem',
                         background: 'rgba(15, 23, 42, 0.8)', border: `2px solid ${rut ? COLORS.primaryHover : COLORS.cardBorder}`,
                         borderRadius: '16px', color: COLORS.textMain, fontSize: '1.05rem', fontWeight: 600,
                         outline: 'none', transition: 'all 0.3s', boxShadow: 'inset 0 4px 6px rgba(0,0,0,0.2)'
                       }}
                   />
                </div>
             </div>
             
             <button 
                 type="submit" 
                 disabled={loading || !rut}
                 style={{ 
                   height: '54px', padding: '0 2.5rem', borderRadius: '16px', border: 'none',
                   background: rut ? `linear-gradient(135deg, ${COLORS.primary}, #5b21b6)` : 'rgba(30, 41, 59, 0.8)',
                   color: rut ? '#fff' : COLORS.textMuted, fontWeight: 800, fontSize: '1rem',
                   display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: rut ? 'pointer' : 'not-allowed',
                   boxShadow: rut ? `0 10px 25px rgba(139, 92, 246, 0.3)` : 'none',
                   transform: isHoveredBtn && rut && !loading ? 'translateY(-2px)' : 'none', transition: 'all 0.2s'
                 }}
                 onMouseEnter={() => setIsHoveredBtn(true)}
                 onMouseLeave={() => setIsHoveredBtn(false)}
             >
                 {loading ? (
                   <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Activity size={18} className="animate-pulse" /> Procesando...
                   </span>
                 ) : (
                   <><Search size={18} /> Consultar Red</>
                 )}
             </button>
          </form>
      </div>

      {/* Manejo de Errores */}
      {error && (
          <div style={{ animation: 'fade-in 0.3s ease-out', padding: '1.5rem', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)', borderRadius: '20px', color: COLORS.danger, display: 'flex', alignItems: 'center', gap: '1rem', fontWeight: 600, marginBottom: '2rem', boxShadow: '0 10px 25px rgba(239,68,68,0.1)' }}>
             <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'rgba(239, 68, 68, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                 <AlertTriangle size={20} />
             </div>
             <div>{error}</div>
          </div>
      )}

      {/* Resultados Dinámicos */}
      {resultado && (
          <div style={{ animation: 'fade-in 0.4s ease-out', marginTop: '3rem' }}>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem', padding: '0 1rem' }}>
                  <div style={{ width: 64, height: 64, borderRadius: '20px', background: 'linear-gradient(135deg, #1e293b, #0f172a)', border: '1px solid rgba(139,92,246,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: COLORS.primaryHover, boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.5)' }}>
                      <User size={28} />
                  </div>
                  <div>
                      <div style={{ fontSize: '0.8rem', color: COLORS.primaryHover, textTransform: 'uppercase', fontWeight: 800, letterSpacing: '0.1em', marginBottom: '0.2rem' }}>Expediente Clínico</div>
                      <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#fff' }}>{resultado.paciente}</div>
                  </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                  <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: COLORS.textMain }}>Tus trámites e interconsultas</h3>
                  <div style={{ padding: '0.2rem 0.8rem', background: 'rgba(255,255,255,0.1)', borderRadius: 100, fontSize: '0.8rem', fontWeight: 700, color: '#fff' }}>{resultado.solicitudes.length} registros</div>
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  {resultado.solicitudes.map((sol: any, index: number) => (
                       <div key={sol.id} style={{ ...cardStyle, padding: 0 }}>
                           {/* Priority bar indicator */}
                           <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 6, background: sol.prioridad === 'ALTA' ? COLORS.danger : COLORS.warning }}></div>
                           
                           <div style={{ padding: '2rem 2rem 2rem 3rem', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1.5rem' }}>
                               <div style={{ flex: 1, minWidth: 250 }}>
                                   <div style={{ fontSize: '0.75rem', fontWeight: 800, color: COLORS.textMuted, textTransform: 'uppercase', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                       Solicitud Derivada #{sol.id}93847
                                   </div>
                                   <div style={{ fontSize: '1.4rem', fontWeight: 800, color: COLORS.textMain, marginBottom: '0.8rem' }}>
                                       {sol.especialidad}
                                   </div>
                                   <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '0.8rem 1.5rem', alignItems: 'center' }}>
                                       <Clock size={16} color={COLORS.textMuted} />
                                       <span style={{ fontSize: '0.9rem', color: COLORS.textMuted, fontWeight: 600 }}>Fecha de Ingreso: <strong style={{ color: '#fff' }}>{sol.fechaIngreso}</strong></span>
                                       
                                       <Building2 size={16} color={COLORS.textMuted} />
                                       <span style={{ fontSize: '0.9rem', color: COLORS.textMuted, fontWeight: 600 }}>Recinto Asignado: <strong style={{ color: '#fff' }}>{sol.hospital}</strong></span>
                                   </div>
                               </div>
                               
                               <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '1rem' }}>
                                   {mapEstado(sol.estado)}
                                   <div style={{ fontSize: '0.7rem', color: COLORS.textMuted, fontWeight: 800, textTransform: 'uppercase', textAlign: 'right' }}>
                                       Priordad Clínica:<br/>
                                       <strong style={{ color: sol.prioridad === 'ALTA' ? COLORS.danger : COLORS.warning, fontSize: '1.1rem' }}>{sol.prioridad}</strong>
                                   </div>
                               </div>
                           </div>
                       </div>
                  ))}
              </div>
          </div>
      )}

      {/* Footer Info */}
      <div style={{ marginTop: '4rem', padding: '1.5rem', borderRadius: '16px', background: 'rgba(255,255,255,0.02)', textAlign: 'center', fontSize: '0.85rem', color: '#64748b', border: `1px solid ${COLORS.cardBorder}` }}>
          <strong>Punto de Información:</strong> Los datos de este portal matriz se sincronizan con las diferentes entidades de salud cada 24 horas. Para una asesoría detallada por favor identifícate en el Portal Paciente.
      </div>
    </div>
  );
}
