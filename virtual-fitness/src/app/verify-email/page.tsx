'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';

export default function VerifyEmailPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [loading, setLoading] = useState(false);
  const [resendDisabled, setResendDisabled] = useState(false);

  const API_URL = process.env.NEXT_PUBLIC_API_URL!;

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = Cookies.get("token");
        const res = await fetch(`${API_URL}/user`, {
           headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        if (!res.ok) throw new Error('No se pudo cargar el usuario');

        const user = await res.json();
        setEmail(user.email);
      } catch (err) {
        console.error('Error cargando usuario:', err);
        router.push('/login');
      }
    };

    fetchUser();
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    setStatus('idle');

    try {
      await fetch(`${API_URL}/sanctum/csrf-cookie`, {
        credentials: 'include',
      });

      const res = await fetch(`${API_URL}/verify-email`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({ email, code }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Error al verificar');

      setMessage('Correo verificado con éxito 🎉');
      setStatus('success');
      setTimeout(() => {
        router.push('/checkout');
      }, 2000);
    } catch (err: any) {
      setStatus('error');
      setMessage(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setResendDisabled(true);
    setMessage('');
    setStatus('idle');

    try {
      await fetch(`${API_URL}/sanctum/csrf-cookie`, {
        credentials: 'include',
      });

      const res = await fetch(`${API_URL}/resend-code`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({ email }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Error al reenviar');

      setMessage('Código reenviado correctamente ✅');
      setStatus('success');
    } catch (err: any) {
      setMessage(err.message);
      setStatus('error');
    } finally {
      setTimeout(() => setResendDisabled(false), 60000);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#121212] px-4 py-16">
      <form
        onSubmit={handleSubmit}
        className="bg-[#1a1a1a] border border-red-700 p-8 rounded-3xl shadow-[0_8px_30px_rgba(255,0,0,0.3)] max-w-sm w-full text-white space-y-6"
      >
        <h2 className="text-2xl font-bold text-center uppercase">Verificar Email</h2>
        <p className="text-sm text-center text-gray-400">
          Ingresa el código que enviamos a <strong>{email || '...'}</strong>
        </p>

        {message && (
          <p
            className={`text-center font-medium ${
              status === 'success'
                ? 'text-green-400'
                : status === 'error'
                ? 'text-red-400'
                : 'text-gray-400'
            }`}
          >
            {message}
          </p>
        )}

        <input
          type="text"
          maxLength={6}
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Código de 6 dígitos"
          className="w-full px-4 py-2 bg-black border border-red-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 transition text-white text-center tracking-widest text-xl"
          required
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg shadow-lg transition"
        >
          {loading ? 'Verificando...' : 'Verificar'}
        </button>

        <p className="text-center text-sm text-gray-500">
          ¿No recibiste el código?{' '}
          <button
            type="button"
            onClick={handleResend}
            disabled={resendDisabled}
            className="text-red-400 hover:underline disabled:opacity-50"
          >
            {resendDisabled ? 'Reenviado (espera...)' : 'Reenviar'}
          </button>
        </p>
      </form>
    </div>
  );
}
