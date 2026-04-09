import { useState } from 'react';
import { Search, CalendarDays, Building2, Stethoscope, ChevronRight, ArrowLeft, Clock, MapPin, User, CheckCircle2, AlertTriangle } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const COLORS = {
  primary: '#2484d8',
  primaryHover: '#5aa6e3',
  primaryLight: 'rgba(36, 132, 216, 0.15)',
  cardBg: 'rgba(15, 23, 42, 0.6)',
  cardBorder: 'rgba(255, 255, 255, 0.08)',
  textMain: '#f8fafc',
  textMuted: '#94a3b8',
  success: '#22c55e',
  warning: '#eab308',
};

const diccionariosMedicos: Record<string, { nombre: string; titulo: string; }[]> = {
  'Cardiología': [
    { nombre: 'Dr. Roberto Díaz', titulo: 'Cardiólogo Intervencionista' },
    { nombre: 'Dra. Elena Castro', titulo: 'Cardióloga Clínica' },
    { nombre: 'Dr. Manuel Pizarro', titulo: 'Ecocardiografista' },
    { nombre: 'Dra. Sofía Valdés', titulo: 'Electrofisióloga' },
    { nombre: 'Dr. Jaime Muñoz', titulo: 'Cardiólogo' },
  ],
  'Dermatología': [
    { nombre: 'Dra. Ana López', titulo: 'Dermatóloga Clínica' },
    { nombre: 'Dr. Simón Vallejos', titulo: 'Dermato-oncología' },
    { nombre: 'Dra. Carla Fuentes', titulo: 'Dermatología Pediátrica' },
    { nombre: 'Dr. Felipe Arancibia', titulo: 'Dermatologo' },
    { nombre: 'Dra. Patricia Silva', titulo: 'Dermatologa' },
  ],
  'Gastroenterología': [
    { nombre: 'Dr. Andrés Bello', titulo: 'Gastroenterólogo' },
    { nombre: 'Dra. Macarena Soto', titulo: 'Hepatóloga' },
    { nombre: 'Dr. Ricardo Moya', titulo: 'Endoscopista' },
    { nombre: 'Dra. Elena Rojas', titulo: 'Gastroenterología Adultos' },
    { nombre: 'Dr. Fernando Ibáñez', titulo: 'Gastroenterólogo' },
  ],
  'Neurología': [
    { nombre: 'Dr. Hermann Silva', titulo: 'Neurólogo Clínico' },
    { nombre: 'Dra. Paola Ruiz', titulo: 'Neurología Vascular' },
    { nombre: 'Dr. Pablo Contreras', titulo: 'Epileptólogo' },
    { nombre: 'Dra. Valentina Gómez', titulo: 'Neurofisióloga' },
    { nombre: 'Dr. Matías Vargas', titulo: 'Neurólogo' },
  ],
  'Oftalmología': [
    { nombre: 'Dra. Mónica Sepúlveda', titulo: 'Oftalmóloga General' },
    { nombre: 'Dr. Jorge Pizarro', titulo: 'Retinólogo' },
    { nombre: 'Dra. Catalina Duarte', titulo: 'Glaucoma' },
    { nombre: 'Dr. Sebastián Toro', titulo: 'Oculoplastía' },
    { nombre: 'Dra. Isabel Cárdenas', titulo: 'Oftalmóloga Pediátrica' },
  ],
  'Pediatría': [
    { nombre: 'Dra. Sofía Martínez', titulo: 'Pediatra General' },
    { nombre: 'Dr. Fernando Rojas', titulo: 'Neonatólogo' },
    { nombre: 'Dra. Andrea Vidal', titulo: 'Infectóloga Pediátrica' },
    { nombre: 'Dr. Carlos Vega', titulo: 'Broncopulmonar Infantil' },
    { nombre: 'Dra. Mariana López', titulo: 'Pediatra General' },
  ],
  'Traumatología': [
    { nombre: 'Dr. Carlos Reyes', titulo: 'Traumatología General' },
    { nombre: 'Dr. Claudio Soto', titulo: 'Traumatología Deportiva' },
    { nombre: 'Dra. Beatriz Ponce', titulo: 'Cirugía de Mano' },
    { nombre: 'Dr. Eduardo Peña', titulo: 'Cirugía de Columna' },
    { nombre: 'Dr. Gabriel San Martín', titulo: 'Traumatología Infantil' },
  ],
};

const especialidades = Object.keys(diccionariosMedicos);

const hospitales = [
  { id: 1, nombre: 'Hospital Regional de Iquique' },
  { id: 2, nombre: 'Hospital Dr. Juan Noé Crevani' },
  { id: 3, nombre: 'Hospital de Calama Dr. Carlos Cisternas' },
];

function generarCuposConsultas(especialidad: string, fechaStr: string, hospitalNombre: string) {
  const fecha = new Date(fechaStr + 'T12:00:00');
  const diaSemana = fecha.getDay();
  const seed = fecha.getDate() + fecha.getMonth() * 31;

  const bloqueHrs = ['08:00', '08:30', '09:00', '09:20', '09:40', '10:00', '10:30', '11:00', '11:20', '11:40', '12:00', '14:00', '14:30', '15:00', '15:20', '15:40', '16:00', '16:30'];
  const hrsDisponibles = diaSemana === 6 ? bloqueHrs.filter(h => parseInt(h) <= 12) : diaSemana === 0 ? [] : bloqueHrs;

  if (hrsDisponibles.length === 0) return [];

  const cupos: any[] = [];
  const medicosPool = diccionariosMedicos[especialidad] || [{ nombre: 'Dr. Médico Staff', titulo: 'Médico Cirujano Minsal' }, { nombre: 'Dra. Médico Staff', titulo: 'Médico Cirujano Minsal' }];
  
  // Simulamos que al día de hoy solo unos pocos médicos específicos tienen agenda en este hospital
  const medicosTurno = medicosPool.slice(seed % 2, (seed % 2) + 3);

  hrsDisponibles.forEach((hora, idx) => {
    // Ruido basado en seed + nombre para generar una distribución creíble
    const randomHash = (seed * 13 + idx * 23 + parseInt(hora.replace(':',''))) % 100;
    
    // ~50% disponibilidad
    if (randomHash < 50) {
      const docIdx = (randomHash + idx) % medicosTurno.length;
      const esUltimas = randomHash < 15;
      const numBox = (randomHash % 12) + 1; // Box 1-12

      cupos.push({
        id: seed * 2000 + idx,
        fecha: fechaStr,
        hora,
        medico: medicosTurno[docIdx].nombre,
        tituloDoc: medicosTurno[docIdx].titulo,
        especialidad: especialidad,
        hospital: hospitalNombre,
        box: `Box ${numBox}`,
        tipo: esUltimas ? 'ultimas' : 'disponible',
      });
    }
  });

  cupos.sort((a,b) => a.hora.localeCompare(b.hora));
  return cupos;
}

interface Props {
  onVolver?: () => void;
  modoPaciente?: boolean;
}

export default function ModuloConsultas({ onVolver, modoPaciente = false }: Props) {
  const router = useRouter();
  const [búsqueda, setBúsqueda] = useState(false);
  const [resultados, setResultados] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [domingoError, setDomingoError] = useState(false);
  const [agendandoId, setAgendandoId] = useState<number | null>(null);
  const [agendadoId, setAgendadoId] = useState<number | null>(null);
  const [filtroTurno, setFiltroTurno] = useState<'todos' | 'mañana' | 'tarde'>('todos');

  const handleAgendarRapido = async (cita: any) => {
    setAgendandoId(cita.id);
    try {
      const res = await fetch('/api/citas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          especialidad: cita.especialidad,
          fechaHora: `${cita.fecha}T${cita.hora}:00`,
          doctor: cita.medico,
          hospital: cita.hospital
        }),
      });
      if (res.ok) {
        setAgendadoId(cita.id);
        setTimeout(() => router.push('/paciente/dashboard'), 1500);
      }
    } finally {
      setAgendandoId(null);
    }
  };

  const handleSearch = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setDomingoError(false);
    
    const formData = new FormData(e.currentTarget);
    const especialidadBuscada = formData.get('especialidad')?.toString() || 'Medicina General';
    const hospitalId = formData.get('hospital')?.toString();
    const hospitalNombre = hospitales.find(h => h.id.toString() === hospitalId)?.nombre || 'Establecimientos Red Norte';
    const fechaBuscada = formData.get('fecha')?.toString() || new Date().toISOString().split('T')[0];

    const diaSem = new Date(fechaBuscada + 'T12:00:00').getDay();
    if (diaSem === 0) { setDomingoError(true); setBúsqueda(true); setResultados([]); return; }

    setLoading(true); setBúsqueda(true);
    await new Promise(r => setTimeout(r, 800));
    
    const cuposGen = generarCuposConsultas(especialidadBuscada, fechaBuscada, hospitalNombre);
    setResultados(cuposGen);
    setFiltroTurno('todos');
    setLoading(false);
  };

  const cuposFiltrados = resultados.filter(c => {
    if (filtroTurno === 'mañana') return parseInt(c.hora.split(':')[0]) < 13;
    if (filtroTurno === 'tarde') return parseInt(c.hora.split(':')[0]) >= 13;
    return true;
  });

  const totalDisponibles = cuposFiltrados.filter(c => c.tipo === 'disponible').length;
  const totalUltimas = cuposFiltrados.filter(c => c.tipo === 'ultimas').length;

  const cardStyle = {
    background: COLORS.cardBg,
    backdropFilter: 'blur(20px)',
    border: `1px solid ${COLORS.cardBorder}`,
    borderRadius: '24px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
  };

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: '3rem 1.5rem', minHeight: 'calc(100vh - 72px)', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      
      {/* Botón Volver */}
      <div style={{ marginBottom: '2rem' }}>
        {onVolver && (
          <button
            onClick={onVolver}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
              background: 'rgba(255,255,255,0.05)', border: `1px solid ${COLORS.cardBorder}`,
              borderRadius: '12px', padding: '0.6rem 1.25rem',
              color: COLORS.textMuted, fontWeight: 700, fontSize: '0.9rem', cursor: 'pointer',
              transition: 'all 0.2s'
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = '#fff'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.color = COLORS.textMuted; }}
          >
            <ArrowLeft size={18} /> Volver a servicios
          </button>
        )}
      </div>

      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <div style={{
          width: 72, height: 72, borderRadius: '24px', margin: '0 auto 1.5rem auto',
          background: 'linear-gradient(135deg, #1e3a8a, #2484d8)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 12px 40px rgba(36,132,216,0.35)',
        }}>
          <Stethoscope size={34} color="white" />
        </div>
        <h1 style={{ fontSize: '2.8rem', fontWeight: 900, color: '#fff', marginBottom: '0.7rem', letterSpacing: '-0.03em' }}>
          Consultas <span style={{ color: COLORS.primaryHover }}>Médicas</span>
        </h1>
        <p style={{ color: COLORS.textMuted, fontSize: '1.1rem', maxWidth: 600, margin: '0 auto', lineHeight: 1.6 }}>
          Busca disponibilidad de especialistas en nuestra red de hospitales y agenda tu consulta médica en minutos.
        </p>
      </div>

      {/* Buscador */}
      <div style={{ ...cardStyle, padding: '2.5rem', marginBottom: '3rem', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg, transparent, ${COLORS.primary}, transparent)` }}></div>
        <form onSubmit={handleSearch} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem', alignItems: 'end' }}>
          
          {[
            { label: 'Especialidad', name: 'especialidad', icon: Stethoscope, type: 'select', opts: especialidades },
            { label: 'Establecimiento (Opcional)', name: 'hospital', icon: Building2, type: 'select-hospital', opts: hospitales },
            { label: 'Fecha a partir de', name: 'fecha', icon: CalendarDays, type: 'date' },
          ].map((field) => (
            <div key={field.name}>
              <label style={{ display: 'block', fontSize: '0.7rem', fontWeight: 800, color: COLORS.textMuted, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem', marginLeft: '0.25rem' }}>{field.label}</label>
              <div style={{ position: 'relative' }}>
                <field.icon size={18} color={COLORS.primary} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                {field.type === 'select' ? (
                  <select name={field.name} required style={{ width: '100%', padding: '0.9rem 1rem 0.9rem 2.7rem', background: 'rgba(15,23,42,0.8)', border: `1px solid ${COLORS.cardBorder}`, borderRadius: '14px', color: COLORS.textMain, fontSize: '0.95rem', fontWeight: 600, appearance: 'none', cursor: 'pointer', outline: 'none' }}>
                    <option value="">Seleccione...</option>
                    {field.opts?.map((o: any) => <option key={o} value={o}>{o}</option>)}
                  </select>
                ) : field.type === 'select-hospital' ? (
                  <select name={field.name} style={{ width: '100%', padding: '0.9rem 1rem 0.9rem 2.7rem', background: 'rgba(15,23,42,0.8)', border: `1px solid ${COLORS.cardBorder}`, borderRadius: '14px', color: COLORS.textMain, fontSize: '0.95rem', fontWeight: 600, appearance: 'none', cursor: 'pointer', outline: 'none' }}>
                    <option value="">Todos los recintos</option>
                    {field.opts?.map((h: any) => <option key={h.id} value={h.id}>{h.nombre}</option>)}
                  </select>
                ) : (
                  <input type="date" name={field.name} required style={{ width: '100%', padding: '0.9rem 1rem 0.9rem 2.7rem', background: 'rgba(15,23,42,0.8)', border: `1px solid ${COLORS.cardBorder}`, borderRadius: '14px', color: COLORS.textMain, fontSize: '0.95rem', fontWeight: 600, outline: 'none', colorScheme: 'dark' }} />
                )}
              </div>
            </div>
          ))}

          <button
            type="submit"
            disabled={loading}
            style={{
              height: '54px', padding: '0 1.5rem', borderRadius: '14px', border: 'none',
              background: `linear-gradient(135deg, ${COLORS.primary}, #1e3a8a)`,
              color: '#fff', fontWeight: 800, fontSize: '1rem',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', cursor: 'pointer',
              boxShadow: '0 10px 25px rgba(36,132,216,0.3)', transition: 'all 0.2s'
            }}
          >
            <Search size={20} /> {loading ? 'Buscando...' : 'Buscar Horas'}
          </button>
        </form>
      </div>

      {/* Estado de carga */}
      {loading && (
        <div style={{ textAlign: 'center', padding: '4rem', color: COLORS.textMuted }}>
          <div style={{ width: 48, height: 48, border: `4px solid rgba(255,255,255,0.1)`, borderTopColor: COLORS.primary, borderRadius: '50%', animation: 'spin 0.8s linear infinite', margin: '0 auto 1.5rem' }}></div>
          <p style={{ fontWeight: 600, fontSize: '1.1rem' }}>Consultando agendas médicas en la red...</p>
        </div>
      )}

      {/* Resultados */}
      {búsqueda && !loading && (
        <div style={{ animation: 'fade-in 0.4s ease-out' }}>

          {domingoError ? (
            <div style={{ padding: '1.5rem', background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.25)', borderRadius: '20px', display: 'flex', gap: '1rem', alignItems: 'center', color: '#f87171' }}>
              <AlertTriangle size={22} />
              <div><strong>Feriado o domingo.</strong> Por favor selecciona un día hábil (lunes a sábado) para buscar médicos en turno.</div>
            </div>
          ) : resultados.length === 0 ? (
            <div style={{ ...cardStyle, padding: '3rem', textAlign: 'center' }}>
              <p style={{ color: COLORS.textMuted, fontSize: '1.05rem', fontWeight: 600 }}>No hay horas médicas disponibles bajo estos parámetros. Intenta con otra fecha.</p>
            </div>
          ) : (
            <>
              {/* Resumen + Filtritos */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: COLORS.textMain }}>
                    Cupos encontrados <span style={{ color: COLORS.primaryHover }}>({cuposFiltrados.length})</span>
                  </h3>
                  <div style={{ display: 'flex', gap: '1rem', marginTop: '0.4rem', flexWrap: 'wrap' }}>
                    <span style={{ fontSize: '0.8rem', fontWeight: 700, color: COLORS.success }}>✓ {totalDisponibles} disponibles</span>
                    {totalUltimas > 0 && <span style={{ fontSize: '0.8rem', fontWeight: 700, color: COLORS.warning }}>⚠ {totalUltimas} últimas horas</span>}
                  </div>
                </div>
                
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  {[{k:'todos',l:'Todo el día'},{k:'mañana',l:'Solo Mañana'},{k:'tarde',l:'Solo Tarde'}].map(f => (
                    <button key={f.k} onClick={() => setFiltroTurno(f.k as any)} style={{ padding: '0.6rem 1rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)', cursor: 'pointer', fontWeight: 700, fontSize: '0.8rem', background: filtroTurno === f.k ? COLORS.primary : 'rgba(15,23,42,0.6)', color: filtroTurno === f.k ? '#fff' : COLORS.textMuted }}>
                      {f.l}
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
                {cuposFiltrados.map(cita => (
                  <div key={cita.id} style={{ ...cardStyle, padding: 0, position: 'relative', overflow: 'hidden', transition: 'transform 0.2s, box-shadow 0.2s' }}
                    onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-4px)'; (e.currentTarget as HTMLDivElement).style.boxShadow = '0 20px 40px rgba(0,0,0,0.35)'; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)'; (e.currentTarget as HTMLDivElement).style.boxShadow = '0 10px 30px rgba(0,0,0,0.2)'; }}
                  >
                    {/* Top stripe */}
                    <div style={{ height: 4, background: cita.tipo === 'ultimas' ? 'linear-gradient(90deg, #eab308, #f59e0b)' : `linear-gradient(90deg, ${COLORS.primary}, #38bdf8)` }}></div>
                    
                    <div style={{ padding: '1.5rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.25rem' }}>
                        <span style={{ padding: '0.3rem 0.8rem', background: COLORS.primaryLight, border: `1px solid rgba(36,132,216,0.3)`, borderRadius: 100, color: COLORS.primaryHover, fontSize: '0.75rem', fontWeight: 800 }}>
                          {cita.especialidad}
                        </span>
                        {cita.tipo === 'ultimas' && (
                          <span style={{ padding: '0.3rem 0.8rem', background: 'rgba(234,179,8,0.1)', border: '1px solid rgba(234,179,8,0.3)', borderRadius: 100, color: '#fde047', fontSize: '0.7rem', fontWeight: 800 }}>
                            Últimas horas
                          </span>
                        )}
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                        <div style={{ width: 48, height: 48, borderRadius: '16px', background: 'rgba(36,132,216,0.1)', border: `1px solid rgba(36,132,216,0.2)`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: COLORS.primaryHover, flexShrink: 0, fontWeight: 800, fontSize: '1.2rem' }}>
                          {cita.medico.charAt(0)}
                        </div>
                        <div>
                          <div style={{ fontSize: '1.05rem', fontWeight: 800, color: COLORS.textMain }}>{cita.medico}</div>
                          <div style={{ fontSize: '0.75rem', color: COLORS.textMuted, fontWeight: 600, marginTop: '1px' }}>{cita.tituloDoc}</div>
                        </div>
                      </div>

                      <div style={{ display: 'flex', gap: '1rem', padding: '0.75rem 1rem', background: 'rgba(0,0,0,0.2)', borderRadius: '12px', marginBottom: '1.25rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: COLORS.textMain, fontSize: '0.9rem', fontWeight: 700 }}>
                          <CalendarDays size={16} color={COLORS.primaryHover} /> {cita.fecha.split('-').reverse().join('-')}
                        </div>
                        <div style={{ width: 1, background: 'rgba(255,255,255,0.1)' }}></div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: COLORS.textMain, fontSize: '0.95rem', fontWeight: 800 }}>
                          <Clock size={16} color={COLORS.primaryHover} /> {cita.hora}
                        </div>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: COLORS.textMuted, fontSize: '0.8rem', fontWeight: 600, marginBottom: '1.25rem' }}>
                        <MapPin size={13} /> {cita.box} · {cita.hospital}
                      </div>

                      {agendadoId === cita.id ? (
                        <div style={{ width: '100%', padding: '0.9rem', borderRadius: '14px', background: 'rgba(34,197,94,0.15)', border: '1px solid rgba(34,197,94,0.3)', color: COLORS.success, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                          <CheckCircle2 size={20} /> ¡Reservado con éxito!
                        </div>
                      ) : modoPaciente ? (
                        <button
                          onClick={() => handleAgendarRapido(cita)}
                          disabled={agendandoId === cita.id}
                          style={{
                            width: '100%', padding: '0.9rem', borderRadius: '14px', border: 'none',
                            background: `linear-gradient(135deg, #15803d, ${COLORS.success})`,
                            color: '#fff', fontWeight: 800, fontSize: '0.95rem', cursor: 'pointer',
                            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
                            boxShadow: '0 8px 20px rgba(34,197,94,0.25)', transition: 'all 0.2s'
                          }}
                        >
                          {agendandoId === cita.id ? 'Reservando...' : <><CheckCircle2 size={18} /> Reservar Hora</>}
                        </button>
                      ) : (
                        <Link
                          href={`/agendar?id=${cita.id}&esp=${cita.especialidad}&doc=${encodeURIComponent(cita.medico)}&hosp=${encodeURIComponent(cita.hospital)}`}
                          style={{
                            width: '100%', padding: '0.9rem', borderRadius: '14px',
                            background: `linear-gradient(135deg, ${COLORS.primary}, #1e3a8a)`,
                            color: '#fff', fontWeight: 800, fontSize: '0.95rem',
                            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
                            boxShadow: '0 8px 20px rgba(36,132,216,0.25)', textDecoration: 'none',
                            transition: 'all 0.2s'
                          }}
                        >
                          Agendar esta hora <ChevronRight size={18} />
                        </Link>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
