import { NextRequest, NextResponse } from 'next/server';
import { SignJWT } from 'jose';

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || 'rednorte-secret-key-change-in-production-2026'
);

const BACKEND = process.env.BACKEND_URL || 'http://127.0.0.1:8082';

export async function POST(req: NextRequest) {
  const body = await req.json();

  if (!body.rut || !body.nombre || !body.password) {
    return NextResponse.json({ error: 'RUT, nombre y contraseña son requeridos' }, { status: 400 });
  }

  try {
    const res = await fetch(`${BACKEND}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        rut: body.rut,
        nombre: body.nombre,
        password: body.password,
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      let err;
      try { err = JSON.parse(errText); } catch { err = {}; }

      return NextResponse.json(
        { error: err.error || 'Error al crear la cuenta' },
        { status: res.status }
      );
    }

    // Java devuelve sesión inmediata tras el registro
    const data = await res.json();

    // Firmar JWT propio con el usuarioId del nuevo paciente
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
    return NextResponse.json({ error: 'Servicio no disponible. Intenta más tarde.' }, { status: 503 });
  }
}
