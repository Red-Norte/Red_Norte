import { NextRequest, NextResponse } from 'next/server';

const BACKEND = process.env.BACKEND_URL || 'http://localhost:8082';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const especialidad = searchParams.get('especialidad');

  let url = `${BACKEND}/api/medicos`;
  if (especialidad) {
    url += `?especialidad=${encodeURIComponent(especialidad)}`;
  }

  try {
    const res = await fetch(url, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
      cache: 'no-store' // Asegurar datos frescos de Oracle
    });

    if (!res.ok) {
      return NextResponse.json({ error: 'Fallo al conectar con Oracle' }, { status: res.status });
    }

    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: 'Error de red con backend Java' }, { status: 500 });
  }
}
