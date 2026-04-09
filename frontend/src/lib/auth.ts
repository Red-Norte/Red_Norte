// =====================================================
// AUTH HELPERS — JWT sin Supabase
// =====================================================

import { jwtVerify, SignJWT } from 'jose';
import { cookies } from 'next/headers';
import { Rol, Usuario } from '@/types';

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || 'rednorte-secret-key-change-in-production-2026'
);

export const TOKEN_COOKIE = 'rednorte_token';

// =====================================================
// VERIFICAR TOKEN (Server Side)
// =====================================================

export interface JwtPayload {
  sub: string;         // userId
  email: string;
  rol: Rol;
  nombre: string;
  hospitalId?: number;
  exp: number;
  iat: number;
}

export async function verifyToken(token: string): Promise<JwtPayload | null> {
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    return payload as unknown as JwtPayload;
  } catch {
    return null;
  }
}

// =====================================================
// OBTENER SESIÓN ACTUAL (Server Components)
// =====================================================

export async function getSession(): Promise<JwtPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(TOKEN_COOKIE)?.value;
  if (!token) return null;
  return verifyToken(token);
}

export async function getToken(): Promise<string | null> {
  const cookieStore = await cookies();
  return cookieStore.get(TOKEN_COOKIE)?.value || null;
}

// =====================================================
// REDIRECCIÓN POR ROL
// =====================================================

export function getDashboardByRole(rol: Rol): string {
  switch (rol) {
    case 'PACIENTE': return '/paciente/dashboard';
    case 'DOCTOR':   return '/doctor/dashboard';
    case 'ADMIN':    return '/admin/dashboard';
    default:         return '/login';
  }
}
