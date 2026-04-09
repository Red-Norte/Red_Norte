'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { HeartPulse, ArrowRight, User, CreditCard, Lock, CheckCircle2 } from 'lucide-react';

export default function RegistroPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const formData = new FormData(e.currentTarget);
    const rut = formData.get('rut') as string;
    const nombre = formData.get('nombre') as string;
    const password = formData.get('password') as string;
    const confirmPassword = formData.get('confirmPassword') as string;

    try {
      // Validar formato RUT
      if (!/^[0-9]+-[0-9kK]{1}$/.test(rut)) {
        throw new Error('Formato de RUT inválido. Ej: 12345678-9');
      }

      // Validar contraseñas
      if (password !== confirmPassword) {
        throw new Error('Las contraseñas no coinciden');
      }

      // Llamar al backend real
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rut, nombre, password }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Error al crear la cuenta');
      }

      setSuccess(true);
      setTimeout(() => {
        router.push('/paciente/dashboard');
        router.refresh();
      }, 2000);

    } catch (err: any) {
      setError(err.message || 'Error al registrar usuario');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div style={{ display: 'flex', minHeight: 'calc(100vh - 72px)', alignItems: 'center', justifyContent: 'center' }}>
        <div className="glass-card" style={{ padding: '3rem', maxWidth: 400, textAlign: 'center' }}>
          <CheckCircle2 size={64} color="#22c55e" style={{ margin: '0 auto 1.5rem auto' }} />
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '1rem', color: '#f1f5f9' }}>¡Registro Exitoso!</h2>
          <p style={{ color: '#94a3b8', marginBottom: '2rem' }}>
            Tu cuenta ha sido creada. Ingresando a tu portal...
          </p>
          <div className="pulse-dot" style={{ margin: '0 auto', background: '#5aa6e3' }} />
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: '3rem 1.5rem', minHeight: 'calc(100vh - 72px)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="glass-card" style={{ width: '100%', maxWidth: 500, padding: '3rem' }}>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem', justifyContent: 'center' }}>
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
            Crear cuenta de paciente
          </h1>
          <p style={{ color: '#94a3b8', fontSize: '0.9375rem' }}>
            Regístrate para agendar y gestionar tus horas médicas.
          </p>
        </div>

        {error && (
          <div className="alert-banner alert-urgente" style={{ marginBottom: '1.5rem' }}>
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

          {/* Nombre y RUT */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
            <div>
              <label className="rn-label">Nombre completo</label>
              <div style={{ position: 'relative' }}>
                <User size={18} color="#64748b" style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)' }} />
                <input
                  type="text" name="nombre" required placeholder="Juan Pérez"
                  className="rn-input" style={{ paddingLeft: '2.75rem' }}
                />
              </div>
            </div>
            <div>
              <label className="rn-label">RUT</label>
              <div style={{ position: 'relative' }}>
                <CreditCard size={18} color="#64748b" style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)' }} />
                <input
                  type="text" name="rut" required placeholder="12345678-9"
                  className="rn-input" style={{ paddingLeft: '2.75rem' }}
                />
              </div>
            </div>
          </div>

          <div>
            <label className="rn-label">Contraseña</label>
            <div style={{ position: 'relative' }}>
              <Lock size={18} color="#64748b" style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)' }} />
              <input
                type="password" name="password" required placeholder="Mínimo 8 caracteres"
                className="rn-input" style={{ paddingLeft: '2.75rem' }} minLength={8}
              />
            </div>
          </div>

          <div>
            <label className="rn-label">Confirmar contraseña</label>
            <div style={{ position: 'relative' }}>
              <Lock size={18} color="#64748b" style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)' }} />
              <input
                type="password" name="confirmPassword" required placeholder="Repite tu contraseña"
                className="rn-input" style={{ paddingLeft: '2.75rem' }} minLength={8}
              />
            </div>
          </div>

          <button
            type="submit"
            className="btn-primary"
            disabled={loading}
            style={{ padding: '0.875rem', justifyContent: 'center', marginTop: '1rem', fontSize: '1rem' }}
          >
            {loading ? 'Creando cuenta...' : 'Completar Registro'}
            {!loading && <ArrowRight size={18} />}
          </button>
        </form>

        <div style={{ marginTop: '2rem', textAlign: 'center', fontSize: '0.9375rem', color: '#94a3b8' }}>
          ¿Ya tienes cuenta?{' '}
          <Link href="/login" style={{ color: '#5aa6e3', fontWeight: 600, textDecoration: 'none' }}>
            Inicia sesión
          </Link>
        </div>
      </div>
    </div>
  );
}
