import { NextRequest, NextResponse } from 'next/server';
import { SignJWT } from 'jose';

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || 'rednorte-secret-key-change-in-production-2026'
);

// Apunta directo al ms-lista-espera (8082) mientras no hay API Gateway
const BACKEND = process.env.BACKEND_URL || 'http://localhost:8082';

export async function POST(req: NextRequest) {
  const body = await req.json();

  // Validación rápida antes de ir al backend
  if (!body.rut || !body.password) {
    return NextResponse.json({ error: 'RUT y contraseña son requeridos' }, { status: 400 });
  }

  try {
    const res = await fetch(`${BACKEND}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ rut: body.rut, password: body.password }),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      return NextResponse.json(
        { error: err.error || 'RUT o contraseña inválidos' },
        { status: 401 }
      );
    }

    // Java devuelve { token, usuarioId, nombre, rol }
    const data = await res.json();

    // Firmar JWT propio de Next.js con el usuarioId embebido
    const token = await new SignJWT({
      sub: String(data.usuarioId),
      rut: body.rut,
      nombre: data.nombre,
      rol: data.rol,
      usuarioId: data.usuarioId,
    })
      .setProtectedHeader({ alg: 'HS256' })
      .setIssuedAt()
      .setExpirationTime('8h')
      .sign(JWT_SECRET);

    const response = NextResponse.json({ rol: data.rol, nombre: data.nombre, ok: true });
    response.cookies.set('rednorte_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 8,
      path: '/',
    });
    return response;

  } catch {
    // Sin modo mock — el backend debe estar disponible
    return NextResponse.json({ error: 'Servicio no disponible. Intenta más tarde.' }, { status: 503 });
  }
}
