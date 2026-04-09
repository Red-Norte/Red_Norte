import { useState } from 'react';
import { Search, CalendarDays, MapPin, ChevronRight, ArrowLeft, Activity } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const serviciosDentales = [
  'Odontología General', 'Odontopediatría', 'Endodoncia', 'Periodoncia', 'Ortodoncia', 'Cirugía Maxilofacial'
];

interface Props {
    onVolver?: () => void;
    modoPaciente?: boolean;
}

export default function ModuloDental({ onVolver, modoPaciente = false }: Props) {
  const router = useRouter();
  const [búsqueda, setBúsqueda] = useState(false);
  const [resultados, setResultados] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [agendandoId, setAgendandoId] = useState<number | null>(null);

  const handleAgendarRapido = async (cita: any) => {
      setAgendandoId(cita.id);
      try {
          const res = await fetch('/api/citas', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                  especialidad: `Dental: ${cita.servicio}`,
                  fechaHora: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
                  doctor: cita.profesional,
                  hospital: cita.clinica
              })
          });
          if (res.ok) {
              router.push('/paciente/dashboard');
          }
      } finally {
          setAgendandoId(null);
      }
  };

  const handleSearch = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setBúsqueda(true);

    const formData = new FormData(e.currentTarget);
    const espBuscada = formData.get('especialidad')?.toString() || 'Odontología';
    const fDate = formData.get('fecha')?.toString() || '2026-04-14';

    setTimeout(() => {
        setResultados([
            { id: 201, fecha: fDate, hora: '10:00', profesional: 'Dra. Odontólogo Especialista', servicio: espBuscada, clinica: 'Centro de Especialidades Odontológicas' },
            { id: 202, fecha: fDate, hora: '12:30', profesional: 'Dr. Cirujano Dentista', servicio: espBuscada, clinica: 'Cesfam Red Norte' },
        ]);
        setLoading(false);
    }, 800);
  };

  return (
    <div style={{ maxWidth: 1280, margin: '0 auto', padding: '3rem 0', minHeight: 'calc(100vh - 72px)' }}>
      <div style={{ marginBottom: '2rem' }}>
         {onVolver && (
            <button onClick={onVolver} className="btn-secondary" style={{ display: 'inline-flex', padding: '0.5rem 1rem' }}>
               <ArrowLeft size={16} /> Volver
            </button>
         )}
      </div>

      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <div style={{ display: 'inline-flex', background: '#2484d8', padding: '1rem', borderRadius: '50%', marginBottom: '1rem', boxShadow: '0 4px 14px rgba(36,132,216,0.4)' }}>
           <Activity size={32} color="white" />
        </div>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: '#f1f5f9', marginBottom: '1rem' }}>Servicios Dentales</h1>
        <p style={{ color: '#94a3b8', fontSize: '1.125rem', maxWidth: 600, margin: '0 auto' }}>
          Agenda tus prestaciones odontológicas en Centros de Referencia Red Norte.
        </p>
      </div>

      <div className="glass-card" style={{ padding: '2rem', marginBottom: '3rem' }}>
        <form onSubmit={handleSearch} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.25rem', alignItems: 'end' }}>
          <div>
             <label className="rn-label">Prestación Clínica</label>
             <div style={{ position: 'relative' }}>
                <Activity size={16} color="#64748b" style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)' }} />
                <select name="especialidad" className="rn-input" style={{ paddingLeft: '2.5rem', appearance: 'none' }} required>
                    <option value="">Seleccione...</option>
                    {serviciosDentales.map(esp => <option key={esp} value={esp}>{esp}</option>)}
                </select>
             </div>
          </div>
          <div>
             <label className="rn-label">Búsqueda a partir de</label>
             <div style={{ position: 'relative' }}>
                <CalendarDays size={16} color="#64748b" style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)' }} />
                <input type="date" name="fecha" className="rn-input" style={{ paddingLeft: '2.5rem' }} />
             </div>
          </div>
          <div>
              <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }} disabled={loading}>
                 <Search size={18} /> {loading ? 'Buscando...' : 'Buscar'}
              </button>
          </div>
        </form>
      </div>

      {búsqueda && !loading && (
          <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#e2e8f0' }}>Horas Disponibles ({resultados.length})</h3>
              </div>

              {resultados.map(cita => (
                  <div key={cita.id} className="glass-card" style={{ padding: '1.5rem', marginBottom: '1rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                         <span className="badge badge-alta" style={{ background: 'rgba(36,132,216,0.2)', color: '#5aa6e3', border: 'none' }}>Odontología Especializada</span>
                         <span style={{ fontSize: '0.875rem', fontWeight: 600, color: '#f1f5f9' }}>{cita.fecha} {cita.hora}</span>
                      </div>
                      <div style={{ fontSize: '1.125rem', fontWeight: 700, color: '#f1f5f9', marginBottom: '0.25rem' }}>{cita.profesional} ({cita.servicio})</div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: '#94a3b8', fontSize: '0.875rem', marginBottom: '1rem' }}><MapPin size={14} /> {cita.clinica}</div>
                      {modoPaciente ? (
                          <button onClick={() => handleAgendarRapido(cita)} disabled={agendandoId === cita.id} className="btn-secondary" style={{ width: '100%', justifyContent: 'center', background: '#22c55e', color: 'white', borderColor: '#16a34a' }}>
                              {agendandoId === cita.id ? 'Reservando...' : 'Reservar Cita Dental'} <ChevronRight size={16} />
                          </button>
                      ) : (
                          <Link href={`/agendar?id=${cita.id}&esp=${encodeURIComponent(cita.servicio)}&tipo=dental`} className="btn-secondary" style={{ width: '100%', justifyContent: 'center' }}>
                             Agendar esta sesión odontológica <ChevronRight size={16} />
                          </Link>
                      )}
                  </div>
              ))}
          </div>
      )}
    </div>
  );
}
