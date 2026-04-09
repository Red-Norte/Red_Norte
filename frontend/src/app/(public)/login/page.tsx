'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { HeartPulse, ArrowRight, ShieldCheck, CreditCard, Lock } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const formData = new FormData(e.currentTarget);
    const rut = formData.get('rut') as string;
    const password = formData.get('password') as string;

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rut, password })
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'RUT o contraseña inválidos');
      }

      const { rol } = await res.json();

      let redirectUrl = '/paciente/dashboard';
      if (rol === 'ADMIN') redirectUrl = '/admin/dashboard';
      else if (rol === 'DOCTOR') redirectUrl = '/doctor/dashboard';

      router.push(redirectUrl);
      router.refresh();

    } catch (err: any) {
      setError(err.message || 'Error al iniciar sesión');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: 'calc(100vh - 72px)' }}>
      {/* Sección Izquierda - Login */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '4rem 2rem', justifyContent: 'center', alignItems: 'center' }}>
        <div style={{ width: '100%', maxWidth: 400 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2.5rem', justifyContent: 'center' }}>
            <div style={{
              width: 48, height: 48, borderRadius: 14,
              background: 'linear-gradient(135deg, #1a66af, #2484d8)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <HeartPulse size={24} color="white" />
            </div>
          </div>

          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#f1f5f9', marginBottom: '0.5rem' }}>
              Iniciar sesión
            </h1>
            <p style={{ color: '#94a3b8', fontSize: '0.9375rem' }}>
              Ingresa a tu portal RedNorteCL
            </p>
          </div>

          {error && (
             <div className="alert-banner alert-urgente" style={{ marginBottom: '1.5rem' }}>
               <span>{error}</span>
             </div>
          )}

          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div>
              <label className="rn-label">RUT</label>
              <div style={{ position: 'relative' }}>
                <CreditCard size={18} color="#64748b" style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)' }} />
                <input
                  type="text"
                  name="rut"
                  required
                  placeholder="Ej: 12345678-9"
                  className="rn-input"
                  style={{ paddingLeft: '2.75rem' }}
                />
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <label className="rn-label">Contraseña</label>
              </div>
              <div style={{ position: 'relative' }}>
                <Lock size={18} color="#64748b" style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)' }} />
                <input
                  type="password"
                  name="password"
                  required
                  placeholder="••••••••"
                  className="rn-input"
                  style={{ paddingLeft: '2.75rem' }}
                />
              </div>
            </div>

            <button
              type="submit"
              className="btn-primary"
              disabled={loading}
              style={{ padding: '0.875rem', justifyContent: 'center', marginTop: '1rem', fontSize: '1rem' }}
            >
              {loading ? 'Verificando...' : 'Ingresar al sistema'}
              {!loading && <ArrowRight size={18} />}
            </button>
          </form>

          <div style={{ marginTop: '2rem', textAlign: 'center', fontSize: '0.9375rem', color: '#94a3b8' }}>
            ¿No tienes cuenta?{' '}
            <Link href="/registro" style={{ color: '#5aa6e3', fontWeight: 600, textDecoration: 'none' }}>
              Regístrate aquí
            </Link>
          </div>
        </div>
      </div>

      {/* Sección Derecha - Banner RedNorte */}
      <div className="hidden lg:flex" style={{
        flex: 1,
        background: 'linear-gradient(135deg, #0a2847 0%, #030d1a 100%)',
        borderLeft: '1px solid rgba(255,255,255,0.06)'
      }}>
          <div style={{ 
              display: 'flex', flexDirection: 'column', 
              justifyContent: 'center', padding: '4rem', 
              color: 'white', maxWidth: 600, margin: '0 auto' 
          }}>
             <div style={{ 
                 width: 64, height: 64, borderRadius: 16,
                 background: 'rgba(34,197,94,0.15)', border: '1px solid rgba(34,197,94,0.3)',
                 display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '2rem'
              }}>
                 <ShieldCheck size={32} color="#86efac" />
             </div>
             
             <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1.5rem', lineHeight: 1.2 }}>
                 Plataforma unificada<br/>de salud regional
             </h2>
             
             <p style={{ fontSize: '1.125rem', color: '#94a3b8', lineHeight: 1.6, marginBottom: '2rem' }}>
                 Accede de forma segura a tus registros, citas e información médica. Un sistema integrado para pacientes, profesionales y administrativos de toda la red norte.
             </p>

             <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                 {['Autenticación por RUT nacional', 'Historial médico centralizado', 'Notificaciones de lista de espera'].map((item, i) => (
                      <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#cbd5e1' }}>
                          <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#5aa6e3' }} />
                          {item}
                      </li>
                 ))}
             </ul>
          </div>
      </div>
    </div>
  );
}
