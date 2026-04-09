import { EstadoPaciente, PrioridadNivel, TipoAtencion } from '@/types';

interface StatusBadgeProps {
  value: EstadoPaciente | PrioridadNivel | TipoAtencion | string;
  type?: 'estado' | 'prioridad' | 'tipo';
}

const estadoMap: Record<string, string> = {
  PENDIENTE: 'badge-pendiente',
  ATENDIDO: 'badge-atendido',
  CANCELADO: 'badge-cancelado',
  EN_ESPERA: 'badge-pendiente',
};

const prioridadMap: Record<string, { cls: string; label: string }> = {
  MAXIMA: { cls: 'badge-urgente', label: '● URGENTE' },
  ALTA: { cls: 'badge-alta', label: '● ALTA' },
  MEDIA: { cls: 'badge-media', label: '● MEDIA' },
  BAJA: { cls: 'badge-baja', label: '● BAJA' },
};

const tipoMap: Record<string, string> = {
  URGENCIA: 'badge-urgente',
  CIRUGIA: 'badge-alta',
  PROCEDIMIENTO: 'badge-media',
  CONSULTA: 'badge-baja',
};

export default function StatusBadge({ value, type = 'estado' }: StatusBadgeProps) {
  if (type === 'prioridad') {
    const p = prioridadMap[value] || { cls: 'badge-pendiente', label: value };
    return <span className={`badge ${p.cls}`}>{p.label}</span>;
  }

  if (type === 'tipo') {
    return <span className={`badge ${tipoMap[value] || 'badge-pendiente'}`}>{value}</span>;
  }

  return <span className={`badge ${estadoMap[value] || 'badge-pendiente'}`}>{value}</span>;
}
