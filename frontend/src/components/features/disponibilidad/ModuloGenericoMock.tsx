import { useState } from 'react';
import { Search, CalendarDays, ChevronRight, ArrowLeft, Clock, MapPin, User, CheckCircle2, AlertTriangle, Building2 } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const COLORS = {
  cardBg: 'rgba(15, 23, 42, 0.6)',
  cardBorder: 'rgba(255, 255, 255, 0.08)',
  textMain: '#f8fafc',
  textMuted: '#94a3b8',
  success: '#22c55e',
  warning: '#eab308',
};

// ─── Diccionario clínico completo con médicos reales por área ─────────────
const catalogoClinico: Record<string, {
  label: string;
  opciones: string[];
  locacion: string;
  box: string;
  piso: string;
  medicos: { nombre: string; titulo: string; }[];
  accentColor: string;
  gradient: string;
}> = {
  imagenes: {
    label: 'Examen de Imagenología',
    opciones: ['Radiografía Simple', 'Ecografía Abdominal', 'Ecografía Pélvica', 'Resonancia Magnética', 'Scanner TAC Cerebral', 'Mamografía Digital'],
    locacion: 'Centro de Imagenología Avanzada',
    box: 'Box Radiología',
    piso: 'Piso 1',
    medicos: [
      { nombre: 'Dr. Patricio Guzmán Tapia', titulo: 'Radiólogo Intervencional' },
      { nombre: 'Dra. Claudia Herrera Soto', titulo: 'Radióloga Diagnóstica' },
      { nombre: 'Dr. Sergio Valdés Mora', titulo: 'Especialista en Imagenología' },
      { nombre: 'Dra. Ana Maria Fuentes', titulo: 'Radióloga Pediátrica' },
      { nombre: 'Dr. Fernando Rojas', titulo: 'Neuro-radiólogo' },
      { nombre: 'Dra. Beatriz San Martín', titulo: 'Radióloga Ecografista' },
    ],
    accentColor: '#6366f1',
    gradient: 'linear-gradient(135deg, #312e81, #6366f1)',
  },
  telemedicina: {
    label: 'Modalidad de Atención',
    opciones: ['Consulta por Videollamada (Zoom)', 'Consulta Telefónica', 'Seguimiento Crónico Remoto'],
    locacion: 'Plataforma RedNorte Virtual',
    box: 'Sala Virtual',
    piso: 'Acceso desde cualquier dispositivo',
    medicos: [
      { nombre: 'Dr. Álvaro Castillo Arenas', titulo: 'Médico General Telemedicina' },
      { nombre: 'Dra. Marcela Fuentes Brito', titulo: 'Internista Remota' },
      { nombre: 'Dr. Javier Pizarro', titulo: 'Psiquiatra Telemedicina' },
      { nombre: 'Dra. Verónica López', titulo: 'Reumatóloga Remota' },
      { nombre: 'Dr. Diego Cárdenas', titulo: 'Medicina Familiar' },
      { nombre: 'Dra. Andrea Sepúlveda', titulo: 'Neuróloga Remota' },
    ],
    accentColor: '#38bdf8',
    gradient: 'linear-gradient(135deg, #0284c7, #38bdf8)',
  },
  kinesiologia: {
    label: 'Tipo de Terapia',
    opciones: ['Rehabilitación Post-Operatoria', 'Kinesiología Respiratoria', 'Terapia Deportiva', 'Rehabilitación Post-ACV', 'Kinesiterapia Infantil'],
    locacion: 'Gimnasio Clínico de Rehabilitación',
    box: 'Sala Kinesiología',
    piso: 'Piso 3 · Ala Norte',
    medicos: [
      { nombre: 'Klgo. Rodrigo Araya Pérez', titulo: 'Kinesiólogo Deportivo' },
      { nombre: 'Klga. Valentina Muñoz Lagos', titulo: 'Kinesióloga Respiratoria' },
      { nombre: 'Klgo. Daniel Espinoza Roa', titulo: 'Rehabilitación Neurológica' },
      { nombre: 'Klga. Camila Ríos', titulo: 'Kinesióloga Piso Pélvico' },
      { nombre: 'Klgo. Felipe Maldonado', titulo: 'Kinesiólogo Traumatología' },
      { nombre: 'Klga. Natalia Vega', titulo: 'Neurokinesiología Infantil' },
    ],
    accentColor: '#f59e0b',
    gradient: 'linear-gradient(135deg, #b45309, #f59e0b)',
  },
  laboratorio: {
    label: 'Área de Análisis',
    opciones: ['Perfil Bioquímico Completo', 'Hemograma + VHS', 'Orina Completa y Urocultivo', 'Perfil Lipídico', 'TSH y Hormonas Tiroideas', 'PCR y Marcadores Inflamatorios', 'Cultivo y Antibiograma'],
    locacion: 'Laboratorio Clínico Central',
    box: 'Ventanilla Toma de Muestras',
    piso: 'Piso 1 · Acceso Principal',
    medicos: [
      { nombre: 'TM. Carla Romero Díaz', titulo: 'Tecnóloga Médica, Hematología' },
      { nombre: 'TM. Gonzalo Sánchez Ibarra', titulo: 'Tecnólogo Médico, Bioquímica' },
      { nombre: 'TM. Roberto Ávila', titulo: 'Tecnólogo Médico, Inmunología' },
      { nombre: 'TM. Laura Montero', titulo: 'Tecnóloga Médica, Microbiología' },
      { nombre: 'TM. Estefanía Rivas', titulo: 'Tecnóloga Médica' },
      { nombre: 'TENS. Juan Pablo Mora', titulo: 'Técnico Flebotomista' },
    ],
    accentColor: '#f43f5e',
    gradient: 'linear-gradient(135deg, #9f1239, #f43f5e)',
  },
  vacunatorio: {
    label: 'Programa de Vacunación',
    opciones: ['Vacuna Influenza Estacional', 'Refuerzo bivalente COVID-19', 'Programa Nacional de Inmunización (PNI)', 'Vacunación Anti-neumocócica', 'Hepatitis A y B'],
    locacion: 'Punto Vacunatorio Red Norte',
    box: 'Box Enfermería',
    piso: 'Piso 1 · Módulo Prevención',
    medicos: [
      { nombre: 'Enf. Daniela Pizarro Vera', titulo: 'Enfermera Inmunización' },
      { nombre: 'Enf. Carmen Gloria Pinto', titulo: 'Enfermera Coordinadora PNI' },
      { nombre: 'TENS. Felipe Contreras', titulo: 'Técnico de Enfermería' },
      { nombre: 'TENS. Macarena Soto', titulo: 'Técnico de Enfermería' },
      { nombre: 'Enf. Pablo Oyarzún', titulo: 'Enfermero Clínico' },
    ],
    accentColor: '#22c55e',
    gradient: 'linear-gradient(135deg, #166534, #22c55e)',
  },
  domicilio: {
    label: 'Servicio a Domicilio',
    opciones: ['Toma de Sangre (Paciente Postrado)', 'Curación y Manejo de Heridas', 'Kinesiología Domiciliaria', 'Entrega de Fármacos Programa PSCV', 'Control de Presión y Glicemia'],
    locacion: 'Servicio Móvil Domiciliario Red Norte',
    box: 'Coordinación en Terreno',
    piso: 'Zona Urbana / Rural Asignada',
    medicos: [
      { nombre: 'Enf. Patricia Salas Montes', titulo: 'Enfermera Domiciliaria' },
      { nombre: 'Dr. Hernán Silva', titulo: 'Médico Paliativista' },
      { nombre: 'Klga. Francisca Reyes', titulo: 'Kinesióloga Domiciliaria' },
      { nombre: 'TENS. Mauricio Ríos', titulo: 'Técnico Enfermería' },
      { nombre: 'TENS. Carolina Ahumada', titulo: 'Técnico Enfermería' },
    ],
    accentColor: '#8b5cf6',
    gradient: 'linear-gradient(135deg, #4c1d95, #8b5cf6)',
  },
  educacion: {
    label: 'Taller o Programa de Salud',
    opciones: ['Autogestión de la Diabetes Mellitus II', 'Preparación al Parto', 'Talleres de Salud Mental y Bienestar', 'Nutrición y Vida Saludable', 'Manejo del Estrés Crónico'],
    locacion: 'Auditorio Comunal de Salud',
    box: 'Sala de Charlas A/B',
    piso: 'Piso 2 · Ala Educación',
    medicos: [
      { nombre: 'Nutr. Ana González Vera', titulo: 'Nutricionista Clínica' },
      { nombre: 'Psic. Mario Soto Fuentes', titulo: 'Psicólogo Clínico' },
      { nombre: 'Matrona Elsa Pineda', titulo: 'Educación Prenatal' },
      { nombre: 'Nutr. Rodrigo Ceballos', titulo: 'Nutricionista Deportivo' },
      { nombre: 'Asist. Soc. Margarita Paz', titulo: 'Asistente Social' },
    ],
    accentColor: '#2dd4bf',
    gradient: 'linear-gradient(135deg, #0f766e, #2dd4bf)',
  },
  sangre: {
    label: 'Campaña de Donación',
    opciones: ['Donación Voluntaria de Sangre Total', 'Donación de Plaquetas (Aféresis)', 'Donación Dirigida (Familiar)'],
    locacion: 'Banco de Sangre Regional',
    box: 'Sillones de Donación',
    piso: 'Piso 2 · Hemoterapia',
    medicos: [
      { nombre: 'Dr. Carlos Núñez Vidal', titulo: 'Médico Hematólogo' },
      { nombre: 'TM. Sofía Ramos Peña', titulo: 'TM Banco de Sangre' },
      { nombre: 'Dra. Elena Valdivia', titulo: 'Médico Transfusional' },
      { nombre: 'TM. Javier Santander', titulo: 'TM Aféresis' },
      { nombre: 'TENS. Lorena Castillo', titulo: 'TENS Sangre' },
    ],
    accentColor: '#ef4444',
    gradient: 'linear-gradient(135deg, #991b1b, #ef4444)',
  },
  dental: {
    label: 'Prestación Dental',
    opciones: ['Urgencia Dental', 'Caries y Obturación', 'Extracción Simple', 'Limpieza y Profilaxis', 'Revisión Ortodoncia'],
    locacion: 'Clínica Dental Red Norte',
    box: 'Box Dental',
    piso: 'Piso 2 · Ala Odontología',
    medicos: [
      { nombre: 'Od. Pedro Vargas Espinoza', titulo: 'Cirujano Dentista General' },
      { nombre: 'Od. Francisca Ibáñez', titulo: 'Especialista Ortodoncia' },
      { nombre: 'Od. Sebastián Mora', titulo: 'Periodoncia' },
      { nombre: 'Od. Constanza Bello', titulo: 'Endodoncia' },
      { nombre: 'Od. Miguel Pizarro', titulo: 'Odontopediatría' },
      { nombre: 'Od. Tamara Galleguillos', titulo: 'Cirugía Maxilofacial' },
    ],
    accentColor: '#14b8a6',
    gradient: 'linear-gradient(135deg, #0f766e, #14b8a6)',
  },
};

// ─── Generador realista de cupos con variación por fecha ─────────────────
function generarCupos(servicio: any, fechaStr: string, opcionSel: string, ctx: any) {
  const fecha = new Date(fechaStr + 'T12:00:00');
  const diaSemana = fecha.getDay(); // 0=Dom, 6=Sáb
  const seed = fecha.getDate() + fecha.getMonth() * 31;

  // Horarios para consultas en lapsos de 20 o 30 minutos
  const bloqueHrs = ['08:00', '08:30', '09:00', '09:20', '09:40', '10:00', '10:30', '11:00', '11:20', '11:40', '12:00', '14:00', '14:30', '15:00', '15:20', '15:40', '16:00', '16:30'];
  // Si es sábado, solo hasta las 12:00
  const hrsDisponibles = diaSemana === 6 ? bloqueHrs.filter(h => parseInt(h) <= 12) : diaSemana === 0 ? [] : bloqueHrs;

  if (hrsDisponibles.length === 0) return [];

  const cupos: any[] = [];
  const medicos = ctx.medicos;
  
  // Aleatorizar los doctores de turno en el día (eligiendo un subset según el día)
  const medicosDelDia = medicos.slice(seed % 2, (seed % 2) + 4);

  hrsDisponibles.forEach((hora, idx) => {
    // Ruido pseudo-aleatorio basado en la fecha y la hora
    const randomHash = (seed * 11 + idx * 17 + parseInt(hora.replace(':',''))) % 100;
    
    // Probabilidad de que el slot exista: ~45% (simulando que el 55% restante ya fue agendado o no atiende nadie)
    if (randomHash < 45) {
      // Elegir doctor al azar de los que atienden este día
      const docIdx = (randomHash + idx) % medicosDelDia.length;
      const esUltimas = randomHash < 15; // Un pequeño porcentaje como 'últimas horas'

      // Box number randomizer
      const numBox = (randomHash % 5) + 1;

      cupos.push({
        id: seed * 1000 + idx,
        fecha: fechaStr,
        hora,
        medico: medicosDelDia[docIdx],
        detalle: opcionSel,
        lugar: ctx.locacion,
        box: `${ctx.box} ${numBox}`,
        piso: ctx.piso,
        tipo: esUltimas ? 'ultimas' : 'disponible',
      });
    }
  });

  // Ordenar por hora
  cupos.sort((a,b) => a.hora.localeCompare(b.hora));

  return cupos;
}

interface Props {
  servicio: any;
  onVolver?: () => void;
  modoPaciente?: boolean;
}

export default function ModuloGenericoMock({ servicio, onVolver, modoPaciente = false }: Props) {
  const router = useRouter();
  const Icon = servicio?.icon;
  const [resultados, setResultados] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [buscado, setBuscado] = useState(false);
  const [domingoError, setDomingoError] = useState(false);
  const [agendandoId, setAgendandoId] = useState<number | null>(null);
  const [agendadoId, setAgendadoId] = useState<number | null>(null);
  const [filtroTurno, setFiltroTurno] = useState<'todos' | 'mañana' | 'tarde'>('todos');

  const ctx = catalogoClinico[servicio?.id] || {
    label: 'Tipo de Atención',
    opciones: ['Atención General'],
    locacion: 'Centro de Salud Red Norte',
    box: 'Box de Atención',
    piso: 'Piso 1',
    medicos: [{ nombre: 'Profesional de Turno', titulo: 'Servicio Médico' }, { nombre: 'Profesional de Apoyo', titulo: 'Servicio Clínico' }],
    accentColor: '#2484d8',
    gradient: 'linear-gradient(135deg, #1e3a8a, #2484d8)',
  };

  const handleAgendarRapido = async (cita: any) => {
    setAgendandoId(cita.id);
    try {
      const res = await fetch('/api/citas', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          especialidad: `${servicio.titulo}: ${cita.detalle}`,
          fechaHora: `${cita.fecha}T${cita.hora}:00`,
          doctor: cita.medico.nombre,
          hospital: cita.lugar,
        }),
      });
      if (res.ok) { setAgendadoId(cita.id); setTimeout(() => router.push('/paciente/dashboard'), 1500); }
    } finally { setAgendandoId(null); }
  };

  const handleSearch = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setDomingoError(false);
    const formData = new FormData(e.currentTarget);
    const opcionSel = formData.get('especialidad')?.toString() || ctx.label;
    const fecha = formData.get('fecha')?.toString() || new Date().toISOString().split('T')[0];
    const diaSem = new Date(fecha + 'T12:00:00').getDay();

    if (diaSem === 0) { setDomingoError(true); setBuscado(true); setResultados([]); return; }

    setLoading(true); setBuscado(true);
    await new Promise(r => setTimeout(r, 800));
    const cupos = generarCupos(servicio, fecha, opcionSel, ctx);
    setResultados(cupos);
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
    background: COLORS.cardBg, backdropFilter: 'blur(20px)',
    border: `1px solid ${COLORS.cardBorder}`, borderRadius: '24px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
  };

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: '3rem 1.5rem', minHeight: 'calc(100vh - 72px)', fontFamily: 'system-ui, -apple-system, sans-serif' }}>

      {/* Volver */}
      {onVolver && (
        <div style={{ marginBottom: '2rem' }}>
          <button onClick={onVolver} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(255,255,255,0.05)', border: `1px solid ${COLORS.cardBorder}`, borderRadius: '12px', padding: '0.6rem 1.25rem', color: COLORS.textMuted, fontWeight: 700, fontSize: '0.9rem', cursor: 'pointer' }}>
            <ArrowLeft size={18} /> Volver a servicios
          </button>
        </div>
      )}

      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <div style={{ width: 72, height: 72, borderRadius: '24px', margin: '0 auto 1.5rem', background: ctx.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 12px 40px ${ctx.accentColor}55` }}>
          {Icon && <Icon size={34} color="white" />}
        </div>
        <h1 style={{ fontSize: '2.8rem', fontWeight: 900, color: '#fff', marginBottom: '0.6rem', letterSpacing: '-0.03em' }}>
          <span style={{ color: ctx.accentColor }}>{servicio?.titulo}</span>
        </h1>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', flexWrap: 'wrap', marginTop: '0.75rem' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', color: COLORS.textMuted, fontWeight: 600 }}>
            <Building2 size={14} color={ctx.accentColor} /> {ctx.locacion}
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', color: COLORS.textMuted, fontWeight: 600 }}>
            <MapPin size={14} color={ctx.accentColor} /> {ctx.piso}
          </span>
        </div>
      </div>

      {/* Profesionales disponibles */}
      <div style={{ marginBottom: '2.5rem' }}>
        <div style={{ fontSize: '0.75rem', fontWeight: 800, color: COLORS.textMuted, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '1rem' }}>
          Profesionales del Área Médica
        </div>
        <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
          {ctx.medicos.slice(0, 5).map((m: any, i: number) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', background: 'rgba(255,255,255,0.04)', border: `1px solid ${COLORS.cardBorder}`, borderRadius: '12px', padding: '0.75rem 1rem' }}>
              <div style={{ width: 34, height: 34, borderRadius: '50%', background: ctx.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: '0.85rem', fontWeight: 800, color: '#fff', border: `1px solid rgba(255,255,255,0.2)` }}>
                {m.nombre.charAt(0)}
              </div>
              <div>
                <div style={{ fontSize: '0.875rem', fontWeight: 700, color: COLORS.textMain }}>{m.nombre.split(' ')[0]} {m.nombre.split(' ').pop()}</div>
                <div style={{ fontSize: '0.72rem', color: COLORS.textMuted, fontWeight: 600, marginTop: '2px' }}>{m.titulo}</div>
              </div>
            </div>
          ))}
          {ctx.medicos.length > 5 && (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(255,255,255,0.02)', border: `1px dashed ${COLORS.cardBorder}`, borderRadius: '12px', padding: '0.75rem 1rem', fontSize: '0.85rem', color: COLORS.textMuted, fontWeight: 600 }}>
              + {ctx.medicos.length - 5} más
            </div>
          )}
        </div>
      </div>

      {/* Formulario de búsqueda */}
      <div style={{ ...cardStyle, padding: '2.5rem', marginBottom: '2.5rem', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg, transparent, ${ctx.accentColor}, transparent)` }}></div>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: COLORS.textMain, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Search size={18} color={ctx.accentColor} /> Buscar disponibilidad de cupos
        </h3>
        <form onSubmit={handleSearch} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem', alignItems: 'end' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.7rem', fontWeight: 800, color: COLORS.textMuted, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>{ctx.label}</label>
            <div style={{ position: 'relative' }}>
              {Icon && <Icon size={16} color={ctx.accentColor} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />}
              <select name="especialidad" required style={{ width: '100%', padding: '0.9rem 1rem 0.9rem 2.7rem', background: 'rgba(15,23,42,0.8)', border: `1px solid ${COLORS.cardBorder}`, borderRadius: '14px', color: COLORS.textMain, fontSize: '0.95rem', fontWeight: 600, appearance: 'none', cursor: 'pointer', outline: 'none' }}>
                <option value="">Seleccione...</option>
                {ctx.opciones.map((opt: string) => <option key={opt} value={opt}>{opt}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.7rem', fontWeight: 800, color: COLORS.textMuted, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>Fecha de preferencia</label>
            <div style={{ position: 'relative' }}>
              <CalendarDays size={16} color={ctx.accentColor} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
              <input type="date" name="fecha" required style={{ width: '100%', padding: '0.9rem 1rem 0.9rem 2.7rem', background: 'rgba(15,23,42,0.8)', border: `1px solid ${COLORS.cardBorder}`, borderRadius: '14px', color: COLORS.textMain, fontSize: '0.95rem', fontWeight: 600, outline: 'none', colorScheme: 'dark' }} />
            </div>
          </div>

          <button type="submit" disabled={loading} style={{ height: '54px', borderRadius: '14px', border: 'none', background: ctx.gradient, color: '#fff', fontWeight: 800, fontSize: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', cursor: 'pointer', boxShadow: `0 10px 25px ${ctx.accentColor}44` }}>
            <Search size={20} /> {loading ? 'Buscando...' : 'Ver Disponibilidad'}
          </button>
        </form>
      </div>

      {/* Spinner de carga */}
      {loading && (
        <div style={{ textAlign: 'center', padding: '4rem', color: COLORS.textMuted }}>
          <div style={{ width: 48, height: 48, border: `4px solid rgba(255,255,255,0.1)`, borderTopColor: ctx.accentColor, borderRadius: '50%', animation: 'spin 0.8s linear infinite', margin: '0 auto 1.5rem' }}></div>
          <p style={{ fontWeight: 600 }}>Consultando agenda del servicio...</p>
        </div>
      )}

      {/* Resultados */}
      {buscado && !loading && (
        <div style={{ animation: 'fade-in 0.4s ease-out' }}>

          {domingoError ? (
            <div style={{ padding: '1.5rem', background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.25)', borderRadius: '20px', display: 'flex', gap: '1rem', alignItems: 'center', color: '#f87171' }}>
              <AlertTriangle size={22} />
              <div><strong>Centro cerrado los domingos.</strong> Por favor selecciona un día hábil (lunes a sábado).</div>
            </div>
          ) : resultados.length === 0 ? (
            <div style={{ ...cardStyle, padding: '3rem', textAlign: 'center' }}>
              <p style={{ color: COLORS.textMuted, fontSize: '1.05rem', fontWeight: 600 }}>No hay cupos disponibles. Intenta con otra fecha u horario.</p>
            </div>
          ) : (
            <>
              {/* Resumen + filtro turno */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: COLORS.textMain }}>
                    <span style={{ color: ctx.accentColor }}>{cuposFiltrados.length}</span> turnos encontrados
                  </h3>
                  <div style={{ display: 'flex', gap: '1rem', marginTop: '0.4rem', flexWrap: 'wrap' }}>
                    <span style={{ fontSize: '0.8rem', fontWeight: 700, color: COLORS.success }}>✓ {totalDisponibles} disponibles</span>
                    {totalUltimas > 0 && <span style={{ fontSize: '0.8rem', fontWeight: 700, color: COLORS.warning }}>⚠ {totalUltimas} últimas horas</span>}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  {[{k:'todos',l:'Todo el día'},{k:'mañana',l:'Solo Mañana'},{k:'tarde',l:'Solo Tarde'}].map(f => (
                    <button key={f.k} onClick={() => setFiltroTurno(f.k as any)} style={{ padding: '0.6rem 1rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)', cursor: 'pointer', fontWeight: 700, fontSize: '0.8rem', background: filtroTurno === f.k ? ctx.accentColor : 'rgba(15,23,42,0.6)', color: filtroTurno === f.k ? '#fff' : COLORS.textMuted }}>
                      {f.l}
                    </button>
                  ))}
                </div>
              </div>

              {/* Grid de cupos */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.25rem' }}>
                {cuposFiltrados.map(cita => (
                  <div key={cita.id} style={{ ...cardStyle, padding: 0, overflow: 'hidden', transition: 'transform 0.2s, box-shadow 0.2s' }}
                    onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-4px)'; (e.currentTarget as HTMLDivElement).style.boxShadow = `0 20px 40px rgba(0,0,0,0.3)`; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)'; (e.currentTarget as HTMLDivElement).style.boxShadow = '0 10px 30px rgba(0,0,0,0.2)'; }}
                  >
                    <div style={{ height: 4, background: cita.tipo === 'ultimas' ? 'linear-gradient(90deg, #eab308, #f59e0b)' : ctx.gradient }}></div>
                    <div style={{ padding: '1.5rem' }}>

                      {/* Badge tipo */}
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', padding: '0.35rem 0.85rem', background: cita.tipo === 'ultimas' ? 'rgba(234,179,8,0.1)' : `${ctx.accentColor}15`, border: `1px solid ${cita.tipo === 'ultimas' ? 'rgba(234,179,8,0.3)' : `${ctx.accentColor}33`}`, borderRadius: 100, color: cita.tipo === 'ultimas' ? COLORS.warning : ctx.accentColor, fontSize: '0.72rem', fontWeight: 800 }}>
                          {cita.tipo === 'ultimas' ? <AlertTriangle size={12} /> : <CheckCircle2 size={12} />}
                          {cita.tipo === 'ultimas' ? 'Últimas horas' : 'Disponible'}
                        </div>
                        <div style={{ fontSize: '0.8rem', fontWeight: 800, color: COLORS.textMuted }}>{cita.box}</div>
                      </div>

                      {/* Médico */}
                      <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'center', marginBottom: '1rem' }}>
                        <div style={{ width: 44, height: 44, borderRadius: '14px', background: `${ctx.accentColor}18`, border: `1px solid ${ctx.accentColor}33`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontWeight: 800, color: ctx.accentColor, fontSize: '1.1rem' }}>
                          {cita.medico.nombre.charAt(0)}
                        </div>
                        <div>
                          <div style={{ fontSize: '0.95rem', fontWeight: 800, color: COLORS.textMain }}>{cita.medico.nombre}</div>
                          <div style={{ fontSize: '0.75rem', color: COLORS.textMuted, fontWeight: 600 }}>{cita.medico.titulo}</div>
                        </div>
                      </div>

                      {/* Fecha/Hora */}
                      <div style={{ display: 'flex', gap: '0.75rem', padding: '0.85rem', background: 'rgba(0,0,0,0.25)', borderRadius: '14px', marginBottom: '1.25rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', fontWeight: 700, color: COLORS.textMain }}>
                          <CalendarDays size={15} color={ctx.accentColor} /> {cita.fecha.split('-').reverse().join('-')}
                        </div>
                        <div style={{ width: 1, background: 'rgba(255,255,255,0.1)' }}></div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1rem', fontWeight: 800, color: COLORS.textMain }}>
                          <Clock size={15} color={ctx.accentColor} /> {cita.hora}
                        </div>
                      </div>

                      {/* Ubicación */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', color: COLORS.textMuted, fontWeight: 600, marginBottom: '1.25rem' }}>
                        <MapPin size={13} color={COLORS.textMuted} /> {cita.piso} · {cita.lugar}
                      </div>

                      {/* Acción */}
                      {agendadoId === cita.id ? (
                        <div style={{ width: '100%', padding: '0.85rem', borderRadius: '14px', background: 'rgba(34,197,94,0.12)', border: '1px solid rgba(34,197,94,0.3)', color: COLORS.success, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                          <CheckCircle2 size={18} /> ¡Reservado!
                        </div>
                      ) : modoPaciente ? (
                        <button onClick={() => handleAgendarRapido(cita)} disabled={agendandoId === cita.id} style={{ width: '100%', padding: '0.85rem', borderRadius: '14px', border: 'none', background: 'linear-gradient(135deg, #15803d, #22c55e)', color: '#fff', fontWeight: 800, fontSize: '0.95rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', boxShadow: '0 6px 15px rgba(34,197,94,0.25)' }}>
                          {agendandoId === cita.id ? 'Reservando...' : <><CheckCircle2 size={18} /> Reservar Turno</>}
                        </button>
                      ) : (
                        <Link href={`/agendar?id=${cita.id}&esp=${encodeURIComponent(servicio?.titulo || '')}&doc=${encodeURIComponent(cita.medico.nombre)}&hosp=${encodeURIComponent(cita.lugar)}`} style={{ width: '100%', padding: '0.85rem', borderRadius: '14px', background: ctx.gradient, color: '#fff', fontWeight: 800, fontSize: '0.95rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', boxShadow: `0 6px 15px ${ctx.accentColor}33`, textDecoration: 'none' }}>
                          Confirmar turno <ChevronRight size={18} />
                        </Link>
                      )}
                    </div>
                  </div>
                ))}
                
                {cuposFiltrados.length === 0 && (
                   <div style={{ gridColumn: '1 / -1', padding: '3rem', textAlign: 'center', background: 'rgba(255,255,255,0.02)', borderRadius: '16px', border: `1px dashed ${COLORS.cardBorder}` }}>
                     <p style={{ color: COLORS.textMuted, fontSize: '1rem', fontWeight: 600 }}>No hay cupos en el horario seleccionado.</p>
                   </div>
                )}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
