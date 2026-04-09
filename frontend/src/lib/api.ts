// =====================================================
// API CLIENT — RedNorteCL
// Comunicación con el API Gateway (Spring Cloud Gateway)
// =====================================================

import { LoginRequest, LoginResponse, RegistroRequest, ApiResponse } from '@/types';

const API_BASE = process.env.NEXT_PUBLIC_API_GATEWAY_URL || 'http://localhost:8080';

// =====================================================
// HELPER: fetch con JWT automático
// =====================================================

async function apiRequest<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_BASE}${path}`;

  const res = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  if (!res.ok) {
    const error = await res.json().catch(() => ({ mensaje: 'Error desconocido' }));
    throw new Error(error.mensaje || `HTTP ${res.status}`);
  }

  return res.json();
}

// =====================================================
// AUTH — Para uso en Client Components
// =====================================================

export async function loginApi(data: LoginRequest): Promise<LoginResponse> {
  return apiRequest<LoginResponse>('/api/v1/auth/login', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function registrarPacienteApi(data: RegistroRequest): Promise<ApiResponse<{ id: number }>> {
  return apiRequest('/api/v1/auth/registro', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

// =====================================================
// PÚBLICO — Sin autenticación
// =====================================================

export async function getAlertasPublicas() {
  return apiRequest('/api/v1/publico/alertas');
}

export async function getHospitalesPublicos() {
  return apiRequest('/api/v1/hospitales');
}

export async function getDisponibilidad(params: Record<string, string>) {
  const q = new URLSearchParams(params).toString();
  return apiRequest(`/api/v1/reasignacion/horas-disponibles?${q}`);
}

export async function consultarEstadoPorRut(rut: string) {
  return apiRequest(`/api/v1/lista-espera/estado/${encodeURIComponent(rut)}`);
}

// =====================================================
// PACIENTE — Con token JWT
// =====================================================

export async function getCitasPaciente(token: string) {
  return apiRequest('/api/v1/portal-paciente/citas', {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function cancelarCita(citaId: number, token: string) {
  return apiRequest(`/api/v1/lista-espera/${citaId}/cancelar`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });
}

// =====================================================
// DOCTOR — Con token JWT
// =====================================================

export async function getCitasDoctor(token: string) {
  return apiRequest('/api/v1/portal-paciente/doctor/citas-hoy', {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function marcarAtendido(citaId: number, token: string) {
  return apiRequest(`/api/v1/lista-espera/${citaId}/atendido`, {
    method: 'PUT',
    headers: { Authorization: `Bearer ${token}` },
  });
}

// =====================================================
// ADMIN — Con token JWT
// =====================================================

export async function getKpisAdmin(token: string) {
  return apiRequest('/api/v1/admin/kpis', {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function getUsuariosAdmin(token: string) {
  return apiRequest('/api/v1/admin/usuarios', {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function getHospitalesAdmin(token: string) {
  return apiRequest('/api/v1/admin/hospitales', {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function crearDoctor(data: object, token: string) {
  return apiRequest('/api/v1/admin/doctores', {
    method: 'POST',
    body: JSON.stringify(data),
    headers: { Authorization: `Bearer ${token}` },
  });
}
