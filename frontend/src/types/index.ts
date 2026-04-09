// =====================================================
// TIPOS GLOBALES — RedNorteCL
// =====================================================

export type Rol = 'ADMIN' | 'DOCTOR' | 'PACIENTE';

export type EstadoPaciente = 'PENDIENTE' | 'ATENDIDO' | 'CANCELADO' | 'EN_ESPERA';

export type TipoAtencion = 'CONSULTA' | 'PROCEDIMIENTO' | 'CIRUGIA' | 'URGENCIA';

export type PrioridadNivel = 'BAJA' | 'MEDIA' | 'ALTA' | 'MAXIMA';

// =====================================================
// ENTIDADES PRINCIPALES
// =====================================================

export interface Usuario {
  id: number;
  authId: string;
  rut: string;
  nombre: string;
  apellido: string;
  email: string;
  rol: Rol;
  estado: 'ACTIVO' | 'INACTIVO';
  hospitalId?: number;
  especialidad?: string;
  createdAt: string;
}

export interface Hospital {
  id: number;
  nombre: string;
  ciudad: string;
  region: string;
  direccion: string;
  telefono: string;
  email: string;
  estado: 'ACTIVO' | 'INACTIVO';
  especialidades: string[];
  totalCamas?: number;
}

export interface PacienteEspera {
  id: number;
  rut: string;
  nombre: string;
  tipoAtencion: TipoAtencion;
  prioridad: PrioridadNivel;
  fechaIngreso: string;
  estado: EstadoPaciente;
  hospitalId: number;
  hospitalNombre?: string;
  especialidad?: string;
  observaciones?: string;
}

export interface HoraMedica {
  id: number;
  medicoId: number;
  medicoNombre?: string;
  especialidad: string;
  hospitalId: number;
  hospitalNombre?: string;
  fechaHora: string;
  disponible: boolean;
  pacienteAsignadoId?: number;
  duracionMinutos: number;
}

export interface Cita {
  id: number;
  pacienteId: number;
  horaMedicaId: number;
  medicoNombre: string;
  especialidad: string;
  hospitalNombre: string;
  fechaHora: string;
  estado: EstadoPaciente;
  tipoAtencion: TipoAtencion;
  observaciones?: string;
}

export interface HistorialEstado {
  id: number;
  pacienteEsperaId: number;
  estadoAnterior: EstadoPaciente;
  estadoNuevo: EstadoPaciente;
  motivo: string;
  fechaCambio: string;
  usuarioId?: number;
}

export interface AlertaPublica {
  id: number;
  titulo: string;
  mensaje: string;
  tipo: 'INFO' | 'WARNING' | 'URGENTE';
  activa: boolean;
  fechaCreacion: string;
  fechaExpiracion?: string;
}

// =====================================================
// DTOs PARA API
// =====================================================

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  rol: Rol;
  usuario: Usuario;
  expiresIn: number;
}

export interface RegistroRequest {
  rut: string;
  nombre: string;
  apellido: string;
  email: string;
  password: string;
  telefono?: string;
}

export interface BusquedaDisponibilidad {
  especialidad?: string;
  hospitalId?: number;
  fechaDesde?: string;
  fechaHasta?: string;
}

export interface ConsultaEstadoRequest {
  rut: string;
}

export interface ApiResponse<T> {
  data: T;
  mensaje?: string;
  exito: boolean;
}

export interface PaginatedResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  currentPage: number;
  size: number;
}

// =====================================================
// KPIs ADMIN
// =====================================================

export interface KpiDashboard {
  totalPacientesEnEspera: number;
  totalCitasHoy: number;
  totalHospitales: number;
  totalDoctores: number;
  tiempoPromedioEspera: number;
  tasaCancelacion: number;
  citasAtendidas: number;
  urgenciasActivas: number;
}
