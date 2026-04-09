'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Lock, ChevronDown, CalendarDays, Clock, CheckCircle2,
  AlertTriangle, User, Building2, Stethoscope, ChevronRight, Hash
} from 'lucide-react';

const ESPECIALIDADES = [
  'Medicina General', 'Cardiología', 'Dermatología', 'Traumatología',
  'Neurología', 'Pediatría', 'Ginecología', 'Oftalmología',
];

const HOSPITALES = [
  'Hospital de Iquique', 'Hospital de Arica', 'Hospital de Antofagasta',
  'Hospital de Calama', 'CESFAM Norte', 'CESFAM Sur',
];

const HORARIOS = [
  { id: 1, hora: '09:00', medico: 'Dr. Rojas Fuentes',  tipo: 'disponible' },
  { id: 2, hora: '10:30', medico: 'Dr. Rojas Fuentes',  tipo: 'disponible' },
  { id: 3, hora: '12:00', medico: 'Dra. Muñoz Reyes',   tipo: 'ultimas' },
  { id: 4, hora: '15:30', medico: 'Dra. Muñoz Reyes',   tipo: 'disponible' },
];

const DIAS = ['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'];
const CALENDAR_OFFSET = 2; // Empieza en miércoles
const DAYS_IN_MONTH = 30;

function StepBadge({ n, active, completed }: { n: number; active: boolean; completed?: boolean }) {
  if (completed) {
    return (
      <div style={{ width:32, height:32, borderRadius:'50%', background:'rgba(34,197,94,0.15)', border:'2px solid rgba(34,197,94,0.4)', color:'#86efac', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
        <CheckCircle2 size={16} />
      </div>
    );
  }
  return (
    <div style={{
      width:32, height:32, borderRadius:'50%', flexShrink:0, display:'flex', alignItems:'center', justifyContent:'center',
      fontWeight:800, fontSize:'0.9rem', transition:'all 0.3s ease',
      background: active ? 'var(--rn-blue-500)' : 'rgba(255,255,255,0.05)',
      color: active ? '#ffffff' : '#64748b',
      border: active ? '2px solid var(--rn-blue-300)' : '2px solid rgba(255,255,255,0.1)',
      boxShadow: active ? '0 0 15px rgba(36,132,216,0.3)' : 'none'
    }}>
      {n}
    </div>
  );
}

function RNSelect({ value, onChange, options, icon: Icon, label }: { value:string; onChange:(v:string)=>void; options:string[]; icon:any; label:string }) {
  return (
    <div style={{ position:'relative', marginBottom:'1rem' }}>
      <label className="rn-label">{label}</label>
      <div style={{ position:'relative' }}>
        <Icon size={16} color="var(--rn-blue-300)" style={{ position:'absolute', left:14, top:'50%', transform:'translateY(-50%)', pointerEvents:'none' }} />
        <select
          value={value}
          onChange={e => onChange(e.target.value)}
          className="rn-input"
          style={{ paddingLeft:'2.5rem', appearance:'none', cursor:'pointer' }}
        >
          {options.map(o => <option key={o} value={o}>{o}</option>)}
        </select>
        <ChevronDown size={16} color="#64748b" style={{ position:'absolute', right:14, top:'50%', transform:'translateY(-50%)', pointerEvents:'none' }} />
      </div>
    </div>
  );
}

export default function AgendarPublicPage() {
  const router = useRouter();

  const [rut, setRut] = useState('');
  const [especialidad, setEspecialidad] = useState('Medicina General');
  const [hospital, setHospital] = useState('Hospital de Iquique');
  const [diaSeleccionado, setDiaSeleccionado] = useState(7);
  const [horarioId, setHorarioId] = useState<number | null>(1);
  const [confirmado, setConfirmado] = useState(false);
  const [loading, setLoading] = useState(false);

  const horarioSel = HORARIOS.find(h => h.id === horarioId);
  const diasDisponibles = new Set([3,5,7,8,10,12,14,15,17,19,21,24,26,28]);

  const isRutValido = rut.length >= 8;

  async function handleConfirmar() {
    if (!horarioSel || !isRutValido) return;
    setLoading(true);
    try {
      const res = await fetch('/api/citas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          rut, especialidad, hospital, doctor: horarioSel.medico,
          fechaHora: `2026-04-${String(diaSeleccionado).padStart(2,'0')}T${horarioSel.hora}:00`
        }),
      });
      if (res.ok) {
        setConfirmado(true);
        setTimeout(() => router.push('/'), 2200);
      }
    } finally {
      setLoading(false);
    }
  }

  if (confirmado) {
    return (
      <div className="animate-fade-in" style={{ display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', minHeight:'60vh', gap:'1.5rem', textAlign:'center' }}>
        <div style={{ width:80, height:80, borderRadius:'50%', background:'rgba(34,197,94,0.15)', border:'3px solid rgba(34,197,94,0.4)', display:'flex', alignItems:'center', justifyContent:'center' }}>
          <CheckCircle2 size={40} color="#22c55e" />
        </div>
        <h2 style={{ fontSize:'2rem', fontWeight:800, color:'#f1f5f9' }}>¡Reserva confirmada!</h2>
        <p style={{ color:'#94a3b8', fontSize:'1.1rem' }}>Tu atención ha sido reservada con éxito.</p>
      </div>
    );
  }

  const cells: (number | null)[] = [
    ...Array(CALENDAR_OFFSET).fill(null),
    ...Array.from({length: DAYS_IN_MONTH}, (_, i) => i + 1),
  ];
  while (cells.length % 7 !== 0) cells.push(null);

  return (
    <div className="animate-fade-in page-container" style={{ margin:'0 auto', paddingTop:'6rem' }}>
      
      {/* Header */}
      <div style={{ marginBottom:'2.5rem' }}>
        <h1 style={{ fontSize:'2.5rem', fontWeight:800, color:'#ffffff', marginBottom:'0.5rem', letterSpacing:'-0.02em' }}>
          Agendar nueva atención
        </h1>
        <p style={{ color:'#94a3b8', fontSize:'1.1rem', maxWidth:'600px', lineHeight:1.5 }}>
          Reserva una hora médica. Si ya eres paciente, <a href="/login" style={{ color:'var(--rn-blue-400)', textDecoration:'underline' }}>inicia sesión</a> para un proceso automático.
        </p>
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'1fr minmax(320px, 360px)', gap:'2rem', alignItems:'start' }}>
        
        {/* Pasos */}
        <div style={{ display:'flex', flexDirection:'column', gap:'1.5rem' }}>

          {/* Modulo 1 */}
          <div className="glass-card" style={{ padding:'2rem', position:'relative' }}>
            <div style={{ display:'flex', alignItems:'center', gap:'1rem', marginBottom:'1.5rem' }}>
              <StepBadge n={1} active={true} completed={isRutValido && !!(especialidad && hospital)} />
              <div>
                <h3 style={{ fontSize:'1.2rem', fontWeight:700, color:'#f1f5f9' }}>Paciente, especialidad y recinto</h3>
                <p style={{ fontSize:'0.85rem', color:'#94a3b8' }}>Ingresa quién se atenderá y el tipo de atención.</p>
              </div>
            </div>

            <div style={{ maxWidth:'300px', marginBottom:'1.5rem' }}>
              <label className="rn-label">RUT del Paciente</label>
              <div style={{ position:'relative' }}>
                <Hash size={16} color={rut ? "var(--rn-blue-300)" : "#64748b"} style={{ position:'absolute', left:14, top:'50%', transform:'translateY(-50%)', pointerEvents:'none' }} />
                <input 
                  type="text" 
                  className="rn-input" 
                  placeholder="Ej. 12.345.678-9" 
                  value={rut} 
                  onChange={e => setRut(e.target.value)}
                  style={{ paddingLeft:'2.5rem' }}
                />
              </div>
            </div>

            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1.5rem', opacity: isRutValido ? 1 : 0.4, pointerEvents: isRutValido ? 'auto' : 'none', transition:'all 0.3s' }}>
              <RNSelect label="Especialidad médica" value={especialidad} onChange={setEspecialidad} options={ESPECIALIDADES} icon={Stethoscope} />
              <RNSelect label="Hospital / Centro" value={hospital} onChange={setHospital} options={HOSPITALES} icon={Building2} />
            </div>
          </div>

          {/* Modulo 2 */}
          <div className="glass-card" style={{ padding:'2rem', opacity: isRutValido ? 1 : 0.4, pointerEvents: isRutValido ? 'auto' : 'none', transition:'all 0.3s' }}>
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'1.5rem' }}>
              <div style={{ display:'flex', alignItems:'center', gap:'1rem' }}>
                <StepBadge n={2} active={isRutValido} completed={!!diaSeleccionado} />
                <div>
                  <h3 style={{ fontSize:'1.2rem', fontWeight:700, color:'#f1f5f9' }}>Fechas disponibles</h3>
                  <p style={{ fontSize:'0.85rem', color:'#94a3b8' }}>Selecciona un día en el calendario.</p>
                </div>
              </div>
              <div style={{ background:'rgba(255,255,255,0.05)', padding:'0.4rem 1rem', borderRadius:'8px', fontWeight:700, fontSize:'0.9rem' }}>
                Abril 2026
              </div>
            </div>

            <div style={{ maxWidth:'500px', margin:'0 auto' }}>
              <div style={{ display:'grid', gridTemplateColumns:'repeat(7, 1fr)', gap:'0.5rem', marginBottom:'0.5rem' }}>
                {DIAS.map(d => (
                  <div key={d} style={{ textAlign:'center', fontSize:'0.75rem', fontWeight:700, color:'#94a3b8' }}>{d}</div>
                ))}
              </div>
              
              <div style={{ display:'grid', gridTemplateColumns:'repeat(7, 1fr)', gap:'0.5rem' }}>
                {cells.map((day, i) => {
                  if (!day) return <div key={i} style={{ aspectRatio:'1' }} />;
                  const isSelected = day === diaSeleccionado;
                  const hasSlots = diasDisponibles.has(day);
                  return (
                    <button
                      key={i}
                      onClick={() => { if (hasSlots) setDiaSeleccionado(day); }}
                      disabled={!hasSlots}
                      style={{
                        position:'relative', aspectRatio:'1', borderRadius:'12px', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center',
                        fontWeight:isSelected ? 800 : 600, fontSize:'1rem', cursor:hasSlots ? 'pointer' : 'default',
                        background: isSelected ? 'var(--rn-gradient-accent)' : hasSlots ? 'rgba(255,255,255,0.05)' : 'transparent',
                        color: isSelected ? '#fff' : hasSlots ? '#e2e8f0' : '#475569',
                        border: isSelected ? 'none' : '1px solid ' + (hasSlots ? 'rgba(255,255,255,0.1)' : 'transparent'),
                        boxShadow: isSelected ? '0 4px 15px rgba(36,132,216,0.4)' : 'none',
                        transition:'all 0.2s', transform: isSelected ? 'scale(1.05)' : 'none'
                      }}
                    >
                      {day}
                      {hasSlots && !isSelected && <div style={{ width:6, height:6, borderRadius:'50%', background:'var(--rn-green-500)', marginTop:4 }} />}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Modulo 3 */}
          <div className="glass-card" style={{ padding:'2rem', opacity: isRutValido ? 1 : 0.4, pointerEvents: isRutValido ? 'auto' : 'none', transition:'all 0.3s' }}>
             <div style={{ display:'flex', alignItems:'center', gap:'1rem', marginBottom:'1.5rem' }}>
              <StepBadge n={3} active={isRutValido} completed={!!horarioSel} />
              <div>
                <h3 style={{ fontSize:'1.2rem', fontWeight:700, color:'#f1f5f9' }}>Horarios para: <span style={{ color:'var(--rn-blue-300)' }}>Mar {diaSeleccionado} Abr</span></h3>
                <p style={{ fontSize:'0.85rem', color:'#94a3b8' }}>Elige el bloque horario que más te acomode.</p>
              </div>
            </div>

            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem' }}>
              {HORARIOS.map(h => {
                const isSelected = horarioId === h.id;
                return (
                  <div
                    key={h.id}
                    onClick={() => setHorarioId(h.id)}
                    style={{
                      display:'flex', alignItems:'center', justifyContent:'space-between', padding:'1.25rem', borderRadius:'14px', cursor:'pointer',
                      background: isSelected ? 'rgba(36,132,216,0.15)' : 'rgba(255,255,255,0.03)',
                      border: isSelected ? '2px solid var(--rn-blue-400)' : '2px solid rgba(255,255,255,0.08)',
                      transition:'all 0.2s', transform: isSelected ? 'translateY(-2px)' : 'none',
                      boxShadow: isSelected ? '0 8px 24px rgba(36,132,216,0.2)' : 'none'
                    }}
                  >
                    <div style={{ display:'flex', alignItems:'center', gap:'1rem' }}>
                      <div style={{ padding:'0.5rem', borderRadius:'10px', background: isSelected ? 'var(--rn-blue-500)' : 'rgba(0,0,0,0.3)', color: isSelected ? '#fff' : '#94a3b8' }}>
                        <Clock size={20} />
                      </div>
                      <div>
                        <div style={{ fontSize:'1.1rem', fontWeight:700, color: isSelected ? 'var(--rn-blue-300)' : '#f1f5f9', marginBottom:'2px' }}>{h.hora}</div>
                        <div style={{ fontSize:'0.8rem', color:'#94a3b8' }}>{h.medico}</div>
                      </div>
                    </div>
                    {h.tipo === 'ultimas' ? (
                      <span className="badge badge-media">Últimas</span>
                    ) : (
                      <span className="badge badge-baja">Disponible</span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Resumen FIJO */}
        <div style={{ position:'sticky', top:'5rem' }}>
          <div className="glass-card" style={{ padding:'2rem', borderTop:'4px solid var(--rn-blue-400)', boxShadow:'0 20px 40px rgba(0,0,0,0.4)' }}>
            <div style={{ display:'flex', alignItems:'center', gap:'1rem', marginBottom:'2rem', paddingBottom:'1.5rem', borderBottom:'1px solid var(--rn-border)' }}>
              <StepBadge n={4} active={!!horarioSel && isRutValido} />
              <h3 style={{ fontSize:'1.25rem', fontWeight:800, color:'#fff' }}>Resumen reserva</h3>
            </div>

            <div style={{ display:'flex', flexDirection:'column', gap:'1.25rem', marginBottom:'2rem' }}>
              {[
                { label: 'Paciente',     value: rut || '-', icon: User },
                { label: 'Especialidad', value: especialidad, icon: Stethoscope },
                { label: 'Recinto',      value: hospital, icon: Building2 },
                { label: 'Fecha/Hora',   value: horarioSel ? `Mar ${diaSeleccionado} Abr · ${horarioSel.hora}` : '-', icon: CalendarDays },
                { label: 'Médico',       value: horarioSel?.medico || '-', icon: User },
              ].map((item, idx) => (
                <div key={idx} style={{ display:'flex', gap:'1rem', alignItems:'flex-start' }}>
                  <div style={{ width:36, height:36, borderRadius:'10px', background:'rgba(255,255,255,0.05)', display:'flex', alignItems:'center', justifyContent:'center', color:'var(--rn-blue-300)' }}>
                    <item.icon size={16} />
                  </div>
                  <div style={{ paddingTop:'2px' }}>
                    <div style={{ fontSize:'0.75rem', fontWeight:700, color:'#94a3b8', textTransform:'uppercase', letterSpacing:'0.05em', marginBottom:'2px' }}>{item.label}</div>
                    <div style={{ fontSize:'0.9rem', fontWeight:700, color:'#f1f5f9' }}>{item.value}</div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display:'flex', flexDirection:'column', gap:'0.75rem' }}>
              <button
                onClick={handleConfirmar}
                disabled={!horarioSel || loading || !isRutValido}
                className="btn-primary"
                style={{ width:'100%', justifyContent:'center', padding:'1rem', fontSize:'1rem' }}
              >
                {loading ? 'Procesando...' : <><CheckCircle2 size={20} /> Confirmar cita médica</>}
              </button>

              <button
                onClick={() => router.push('/')}
                className="btn-secondary"
                style={{ width:'100%', justifyContent:'center', border:'none', color:'#94a3b8' }}
              >
                Cancelar y volver
              </button>
            </div>
            
          </div>
        </div>

      </div>
    </div>
  );
}
