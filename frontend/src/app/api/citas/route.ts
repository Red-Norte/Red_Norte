import { NextRequest, NextResponse } from 'next/server';
import { jwtVerify } from 'jose';

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || 'rednorte-secret-key-change-in-production-2026'
);

const BACKEND = process.env.BACKEND_URL || 'http://127.0.0.1:8082';

// POST /api/citas — Agendar una cita atada al usuario autenticado
export async function POST(req: NextRequest) {
  const token = req.cookies.get('rednorte_token')?.value;

  if (!token) {
    return NextResponse.json({ error: 'No autorizado. Inicia sesión primero.' }, { status: 401 });
  }

  let usuarioId: number;
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    usuarioId = payload.usuarioId as number;
  } catch {
    return NextResponse.json({ error: 'Sesión expirada. Inicia sesión de nuevo.' }, { status: 401 });
  }

  const body = await req.json();

  const res = await fetch(`${BACKEND}/api/citas`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-User-Id': String(usuarioId), // Pasaporte de identidad para el backend Java
    },
    body: JSON.stringify(body),
  });

  const data = await res.json().catch(() => ({}));
  return NextResponse.json(data, { status: res.status });
}

// GET /api/citas — Solo devuelve las citas del usuario autenticado
export async function GET(req: NextRequest) {
  const token = req.cookies.get('rednorte_token')?.value;

  if (!token) {
    return NextResponse.json({ error: 'No autorizado.' }, { status: 401 });
  }

  let usuarioId: number;
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    usuarioId = payload.usuarioId as number;
  } catch {
    return NextResponse.json({ error: 'Sesión expirada.' }, { status: 401 });
  }

  const res = await fetch(`${BACKEND}/api/citas`, {
    headers: { 'X-User-Id': String(usuarioId) },
  });

  const data = await res.json().catch(() => ({}));
  return NextResponse.json(data, { status: res.status });
}
