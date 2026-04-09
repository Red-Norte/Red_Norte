import { NextRequest, NextResponse } from 'next/server';
import { jwtVerify } from 'jose';

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || 'rednorte-secret-key-change-in-production-2026'
);

export async function GET(req: NextRequest) {
  const token = req.cookies.get('rednorte_token')?.value;

  if (!token) {
    return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
  }

  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    return NextResponse.json({
      id: payload.usuarioId,
      rut: payload.rut,
      nombre: payload.nombre,
      rol: payload.rol
    });
  } catch (error) {
    return NextResponse.json({ error: 'Token inválido' }, { status: 401 });
  }
}
