// =====================================================
// MIDDLEWARE RBAC — RedNorteCL
// Intercepta TODAS las rutas y valida JWT + rol
// =====================================================

import { NextRequest, NextResponse } from 'next/server';
import { jwtVerify } from 'jose';

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || 'rednorte-secret-key-change-in-production-2026'
);

const TOKEN_COOKIE = 'rednorte_token';

// Rutas accesibles sin autenticación
const PUBLIC_ROUTES = ['/', '/disponibilidad', '/agendar', '/estado', '/hospitales', '/login', '/registro'];
const PUBLIC_PREFIXES = ['/api/auth', '/_next', '/favicon', '/images', '/fonts'];

// Matcher de rutas protegidas por rol
const ROLE_ROUTES: Record<string, string[]> = {
  PACIENTE: ['/paciente'],
  DOCTOR:   ['/doctor'],
  ADMIN:    ['/admin'],
};

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 1. Permitir rutas estáticas y públicas de Next.js
  if (PUBLIC_PREFIXES.some(p => pathname.startsWith(p))) {
    return NextResponse.next();
  }

  // 2. Permitir rutas públicas exactas
  if (PUBLIC_ROUTES.includes(pathname)) {
    return NextResponse.next();
  }

  // 3. Obtener y verificar JWT
  const token = request.cookies.get(TOKEN_COOKIE)?.value;

  if (!token) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  let payload: { rol: string; sub: string } | null = null;

  try {
    const { payload: p } = await jwtVerify(token, JWT_SECRET);
    payload = p as { rol: string; sub: string };
  } catch {
    // Token expirado o inválido
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('error', 'session_expired');
    const response = NextResponse.redirect(loginUrl);
    response.cookies.delete(TOKEN_COOKIE);
    return response;
  }

  const rol = payload.rol as string;

  // 4. REGLAS DE ACCESO POR ROL
  // PACIENTE: solo puede acceder a /paciente/*
  if (pathname.startsWith('/paciente') && rol !== 'PACIENTE' && rol !== 'ADMIN') {
    return NextResponse.redirect(new URL(getDashboard(rol), request.url));
  }

  // DOCTOR: solo puede acceder a /doctor/*
  if (pathname.startsWith('/doctor') && rol !== 'DOCTOR' && rol !== 'ADMIN') {
    return NextResponse.redirect(new URL(getDashboard(rol), request.url));
  }

  // ADMIN: solo puede acceder a /admin/*
  if (pathname.startsWith('/admin') && rol !== 'ADMIN') {
    return NextResponse.redirect(new URL(getDashboard(rol), request.url));
  }

  // 5. Pasar headers con info del usuario para server components
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-user-id', payload.sub);
  requestHeaders.set('x-user-rol', rol);

  return NextResponse.next({
    request: { headers: requestHeaders },
  });
}

function getDashboard(rol: string): string {
  switch (rol) {
    case 'PACIENTE': return '/paciente/dashboard';
    case 'DOCTOR':   return '/doctor/dashboard';
    case 'ADMIN':    return '/admin/dashboard';
    default:         return '/login';
  }
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|images|fonts).*)',
  ],
};
