'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  Lock, ChevronDown, CalendarDays, Clock, CheckCircle2,
  AlertTriangle, User, Building2, Stethoscope, ChevronRight, UserRound
} from 'lucide-react';

const ESPECIALIDADES = [
  'Medicina General', 'Cardiología', 'Dermatología', 'Traumatología',
  'Neurología', 'Pediatría', 'Ginecología', 'Oftalmología',
];

const HOSPITALES = [
  'Hospital de Iquique', 'Hospital de Arica', 'Hospital de Antofagasta',
  'Hospital de Calama', 'CESFAM Norte', 'CESFAM Sur',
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
    }}>{n}</div>
  );
}

function RNSelect({ value, onChange, options, icon: Icon, label }: { value:string; onChange:(v:string)=>void; options:string[]; icon:any; label:string }) {
  return (
    <div style={{ position:'relative', marginBottom:'1rem' }}>
      <label className="rn-label">{label}</label>
      <div style={{ position:'relative' }}>
        <Icon size={16} color="var(--rn-blue-300)" style={{ position:'absolute', left:14, top:'50%', transform:'translateY(-50%)', pointerEvents:'none' }} />
        <select value={value} onChange={e => onChange(e.target.value)} className="rn-input" style={{ paddingLeft:'2.5rem', appearance:'none', cursor:'pointer' }}>
          {options.map(o => <option key={o} value={o}>{o}</option>)}
        </select>
        <ChevronDown size={16} color="#64748b" style={{ position:'absolute', right:14, top:'50%', transform:'translateY(-50%)', pointerEvents:'none' }} />
      </div>
    </div>
  );
}

export default function AgendarPage() {
  const router = useRouter();
  const [usuario, setUsuario] = useState({ id: null, rut: '-', nombre: 'Cargando...' });
  const [especialidad, setEspecialidad] = useState('Medicina General');
  const [hospital, setHospital] = useState('Hospital de Iquique');
  const [diaSeleccionado, setDiaSeleccionado] = useState(7);
  
  // Estado para médicos reales de Oracle
  const [medicos, setMedicos] = useState<any[]>([]);
  const [medicoSeleccionado, setMedicoSeleccionado] = useState<any>(null);
  const [loadingMedicos, setLoadingMedicos] = useState(false);
  
  const [horarioSeleccionado, setHorarioSeleccionado] = useState('09:00');
  const [confirmado, setConfirmado] = useState(false);
  const [loading, setLoading] = useState(false);

  // 1. Obtener Identidad (Oracle)
  useEffect(() => {
    fetch('/api/auth/me')
      .then(res => res.json())
      .then(data => { if (data.id) setUsuario(data); })
      .catch(() => console.error("Fallo identidad"));
  }, []);

  // 2. Cargar Médicos Reales de Oracle según Especialidad
  useEffect(() => {
    setLoadingMedicos(true);
    setMedicos([]); // Limpiar mientras carga
    setMedicoSeleccionado(null);
    fetch(`/api/medicos?especialidad=${encodeURIComponent(especialidad)}`)
      .then(res => res.json())
      .then(data => {
        // Garantizar que siempre sea un array aunque el backend devuelva un error u objeto
        const lista = Array.isArray(data) ? data : [];
        setMedicos(lista);
        if (lista.length > 0) setMedicoSeleccionado(lista[0]);
      })
      .catch(() => {
        setMedicos([]); // En error de red, lista vacía
        setMedicoSeleccionado(null);
      })
      .finally(() => setLoadingMedicos(false));
  }, [especialidad]);

  const diasDisponibles = new Set([3,5,7,8,10,12,14,15,17,19,21,24,26,28]);

  async function handleConfirmar() {
    if (!medicoSeleccionado || !usuario.id) return;
    setLoading(true);
    try {
      const res = await fetch('/api/citas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          usuarioId: usuario.id,
          especialidad,
          hospital,
          doctor: medicoSeleccionado.nombre,
          fechaHora: `2026-04-${String(diaSeleccionado).padStart(2,'0')}T${horarioSeleccionado}:00`
        }),
      });

      if (res.ok) {
        setConfirmado(true);
        setTimeout(() => router.push('/paciente/dashboard'), 2200);
      }
    } catch (err) {
      alert("Error con el Backend Oracle");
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
        <h2 style={{ fontSize:'2rem', fontWeight:800, color:'#f1f5f9' }}>¡Reserva Realizada!</h2>
        <p style={{ color:'#94a3b8', fontSize:'1.1rem' }}>Insertado en tabla HORA_MEDICA de Oracle exitosamente.</p>
      </div>
    );
  }

  const cells: (number | null)[] = [
    ...Array(CALENDAR_OFFSET).fill(null),
    ...Array.from({length: DAYS_IN_MONTH}, (_, i) => i + 1),
  ];
  while (cells.length % 7 !== 0) cells.push(null);

  const HORAS = ['08:00', '09:00', '10:00', '11:00', '12:00', '15:00', '16:00', '17:00'];

  return (
    <div className="animate-fade-in page-container" style={{ margin:'0 auto' }}>
      
      {/* Header Identidad */}
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginBottom:'2.5rem' }}>
        <div>
          <div style={{ display:'inline-flex', alignItems:'center', gap:'0.5rem', padding:'0.4rem 1.2rem', borderRadius:'999px', background:'rgba(36,132,216,0.15)', border:'1px solid rgba(36,132,216,0.3)', color:'var(--rn-blue-300)', fontSize:'0.8rem', fontWeight:700, textTransform:'uppercase', letterSpacing:'0.05em', marginBottom:'1rem' }}>
             Oracle Connected: {usuario.rut}
          </div>
          <h1 style={{ fontSize:'2.5rem', fontWeight:800, color:'#ffffff', marginBottom:'0.5rem' }}>Agendar con Médicos Reales</h1>
          <p style={{ color:'#94a3b8', fontSize:'1.1rem' }}>Sincronización directa con el Registro de Profesionales Red Norte.</p>
        </div>
        <div className="glass-card" style={{ display:'flex', alignItems:'center', gap:'1rem', padding:'1rem 1.5rem', borderRadius:'16px' }}>
          <div style={{ width:48, height:48, borderRadius:'50%', background:'var(--rn-gradient-accent)', display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontWeight:800 }}>{usuario.nombre.substring(0,1)}</div>
          <div><div style={{ fontWeight:700, color:'#fff' }}>{usuario.nombre}</div><div style={{ color:'var(--rn-blue-300)', fontSize:'0.85rem' }}>ID Oracle: {usuario.id || '...'}</div></div>
        </div>
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'1fr 360px', gap:'2rem', alignItems:'start' }}>
        <div style={{ display:'flex', flexDirection:'column', gap:'1.5rem' }}>
          
          {/* Módulo Especialidad */}
          <div className="glass-card" style={{ padding:'2rem' }}>
            <div style={{ display:'flex', alignItems:'center', gap:'1rem', marginBottom:'1.5rem' }}>
              <StepBadge n={1} active={true} completed={!!especialidad} />
              <h3 style={{ fontSize:'1.2rem', fontWeight:700, color:'#f1f5f9' }}>Filtro de Especialidad</h3>
            </div>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1.5rem' }}>
              <RNSelect label="Especialidad médica" value={especialidad} onChange={setEspecialidad} options={ESPECIALIDADES} icon={Stethoscope} />
              <RNSelect label="Hospital / Centro" value={hospital} onChange={setHospital} options={HOSPITALES} icon={Building2} />
            </div>
          </div>

          {/* Módulo Fecha */}
          <div className="glass-card" style={{ padding:'2rem' }}>
            <header style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'1.5rem' }}>
              <div style={{ display:'flex', alignItems:'center', gap:'1rem' }}><StepBadge n={2} active={true} completed={!!diaSeleccionado} /><h3 style={{ fontSize:'1.2rem', fontWeight:700, color:'#f1f5f9' }}>Disponibilidad Oracle</h3></div>
              <div style={{ background:'rgba(255,255,255,0.05)', padding:'0.4rem 1rem', borderRadius:'8px', fontWeight:700 }}>Abril 2026</div>
            </header>
            <div style={{ maxWidth:'500px', margin:'0 auto' }}>
              <div style={{ display:'grid', gridTemplateColumns:'repeat(7, 1fr)', gap:'0.5rem' }}>
                {DIAS.map(d => <div key={d} style={{ textAlign:'center', fontSize:'0.75rem', fontWeight:700, color:'#94a3b8' }}>{d}</div>)}
                {cells.map((day, i) => {
                  if (!day) return <div key={i} />;
                  const isS = day === diaSeleccionado;
                  const hasS = diasDisponibles.has(day);
                  return (
                    <button key={i} onClick={() => { if (hasS) setDiaSeleccionado(day); }} style={{
                      position:'relative', aspectRatio:'1', borderRadius:'12px', display:'flex', alignItems:'center', justifyContent:'center',
                      fontWeight:isS ? 800 : 600, fontSize:'1rem', cursor:hasS ? 'pointer' : 'default',
                      background: isS ? 'var(--rn-gradient-accent)' : hasS ? 'rgba(255,255,255,0.05)' : 'transparent',
                      color: isS ? '#fff' : hasS ? '#e2e8f0' : '#475569',
                      border: isS ? 'none' : '1px solid ' + (hasS ? 'rgba(255,255,255,0.1)' : 'transparent'),
                    }}>{day}</button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Módulo Médicos DINÁMICO */}
          <div className="glass-card" style={{ padding:'2rem' }}>
             <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'1.5rem' }}>
              <div style={{ display:'flex', alignItems:'center', gap:'1rem' }}>
                <StepBadge n={3} active={true} completed={!!medicoSeleccionado} />
                <h3 style={{ fontSize:'1.2rem', fontWeight:700, color:'#f1f5f9' }}>Médicos en <span style={{ color:'var(--rn-blue-300)' }}>{especialidad}</span></h3>
              </div>
              {loadingMedicos && <div className="pulse-dot" style={{ background:'var(--rn-blue-400)' }}></div>}
            </div>

            {medicos.length === 0 ? (
              <div style={{ textAlign:'center', padding:'2rem', background:'rgba(0,0,0,0.2)', borderRadius:'12px', border:'1px dashed rgba(255,255,255,0.1)' }}>
                <AlertTriangle size={32} color="var(--rn-media)" style={{ margin:'0 auto 1rem' }} />
                <div style={{ color:'#94a3b8' }}>No hay médicos de {especialidad} en {hospital} cargados en Oracle para esta fecha.</div>
              </div>
            ) : (
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem' }}>
                {medicos.map(med => {
                  const isS = medicoSeleccionado?.id === med.id;
                  return (
                    <div key={med.id} onClick={() => setMedicoSeleccionado(med)} style={{
                      display:'flex', alignItems:'center', gap:'1rem', padding:'1.25rem', borderRadius:'14px', cursor:'pointer',
                      background: isS ? 'rgba(36,132,216,0.15)' : 'rgba(255,255,255,0.03)',
                      border: isS ? '2px solid var(--rn-blue-400)' : '2px solid rgba(255,255,255,0.08)',
                    }}>
                      <div style={{ padding:'0.5rem', borderRadius:'10px', background: isS ? 'var(--rn-blue-500)' : 'rgba(0,0,0,0.3)', color: isS ? '#fff' : '#94a3b8' }}><UserRound size={20}/></div>
                      <div>
                        <div style={{ fontWeight:700, color: isS ? '#fff' : '#f1f5f9' }}>{med.nombre}</div>
                        <div style={{ fontSize:'0.8rem', color:'#94a3b8' }}>Reg: {med.id}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
            
            {medicoSeleccionado && (
              <div style={{ marginTop:'2rem', borderTop:'1px solid var(--rn-border)', paddingTop:'1.5rem' }}>
                 <div className="rn-label">HORARIOS DISPONIBLES</div>
                 <div style={{ display:'flex', gap:'0.5rem', flexWrap:'wrap', marginTop:'0.5rem' }}>
                    {HORAS.map(h => (
                      <button key={h} onClick={() => setHorarioSeleccionado(h)} style={{
                        padding:'0.5rem 1rem', borderRadius:'8px', fontSize:'0.85rem', fontWeight:600, cursor:'pointer',
                        background: horarioSeleccionado === h ? 'var(--rn-green-500)' : 'rgba(255,255,255,0.05)',
                        color: horarioSeleccionado === h ? '#000' : '#cbd5e1',
                        border:'none'
                      }}>{h}</button>
                    ))}
                 </div>
              </div>
            )}
          </div>
        </div>

        {/* Resumen Final */}
        <div style={{ position:'sticky', top:'1.5rem' }}>
          <div className="glass-card" style={{ padding:'2rem', borderTop:'4px solid var(--rn-blue-400)', boxShadow:'0 20px 40px rgba(0,0,0,0.4)' }}>
            <h3 style={{ fontSize:'1.25rem', fontWeight:800, color:'#fff', marginBottom:'1.5rem', paddingBottom:'1rem', borderBottom:'1px solid var(--rn-border)' }}>Sincronización Real</h3>
            <div style={{ display:'flex', flexDirection:'column', gap:'1.25rem', marginBottom:'2rem' }}>
                <div style={{ display:'flex', gap:'1rem' }}>
                  <div style={{ width:36, height:36, borderRadius:'10px', background:'rgba(255,255,255,0.05)', display:'flex', alignItems:'center', justifyContent:'center', color:'var(--rn-blue-300)' }}><User size={16}/></div>
                  <div><div className="rn-label">PACIENTE</div><div style={{ fontWeight:700, color:'#fff' }}>{usuario.nombre}</div><div style={{ fontSize:'0.75rem', color:'#64748b' }}>{usuario.rut}</div></div>
                </div>
                <div style={{ display:'flex', gap:'1rem' }}>
                  <div style={{ width:36, height:36, borderRadius:'10px', background:'rgba(255,255,255,0.05)', display:'flex', alignItems:'center', justifyContent:'center', color:'var(--rn-blue-300)' }}><Stethoscope size={16}/></div>
                  <div><div className="rn-label">MÉDICO</div><div style={{ fontWeight:700, color:'#fff' }}>{medicoSeleccionado?.nombre || 'Pendiente'}</div><div style={{ fontSize:'0.75rem', color:'#64748b' }}>{especialidad}</div></div>
                </div>
                <div style={{ display:'flex', gap:'1rem' }}>
                  <div style={{ width:36, height:36, borderRadius:'10px', background:'rgba(255,255,255,0.05)', display:'flex', alignItems:'center', justifyContent:'center', color:'var(--rn-blue-300)' }}><CalendarDays size={16}/></div>
                  <div><div className="rn-label">TURNO</div><div style={{ fontWeight:700, color:'#fff' }}>Mar {diaSeleccionado} Abr · {horarioSeleccionado}</div></div>
                </div>
            </div>

            <button onClick={handleConfirmar} disabled={!medicoSeleccionado || loading || !usuario.id} className="btn-primary" style={{ width:'100%', justifyContent:'center', padding:'1rem', fontSize:'1rem' }}>
              {loading ? 'Consultando Oracle...' : 'Insertar en HORA_MEDICA'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
