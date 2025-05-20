'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { LogOut } from 'lucide-react';
import Cookies from 'js-cookie';

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [surname, setSurname] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [message, setMessage] = useState('');
  const router = useRouter();

  const API_URL = process.env.NEXT_PUBLIC_API_URL!;

  useEffect(() => {
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !surname || !email || !password || !passwordConfirmation) {
      setMessage('Todos los campos son obligatorios');
      return;
    }

    if (password !== passwordConfirmation) {
      setMessage('Las contraseñas no coinciden');
      return;
    }

    const formData = new FormData();
    formData.append('name', name);
    formData.append('surname', surname);
    formData.append('email', email);
    formData.append('password', password);
    formData.append('password_confirmation', passwordConfirmation);
    if (image) formData.append('image', image);

    try {
      await fetch(`${API_URL}/sanctum/csrf-cookie`, {
        credentials: 'include',
      });

      const res = await fetch(`${API_URL}/register`, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        credentials: 'include',
        body: formData,
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || 'Error al registrar');
      }    
      const result = await res.json();
      Cookies.set('token', result.token, {
        expires: 2 / 24,
        secure: true,
        sameSite: 'lax',
      });
      setMessage(result.message);
      router.push(`/`);
    } catch (err: any) {
      setMessage(err.message);
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const triggerFileInput = () => {
    document.getElementById('file-input')?.click();
  };

  const handleLogout = () => {
    fetch(`${API_URL}/logout`, {
      method: 'POST',
      credentials: 'include',
    }).finally(() => {
      router.push('/');
    });
  };

  return (
    <div className="relative flex items-center justify-center min-h-screen bg-[#121212] px-4 py-16">
      <button
        onClick={handleLogout}
        className="absolute top-4 right-4 flex items-center gap-2 px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 shadow-lg transition-all"
      >
        <LogOut size={20} />
        <span>Salir</span>
      </button>

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-[#1a1a1a] border border-red-700 p-8 rounded-3xl shadow-[0_8px_30px_rgba(255,0,0,0.3)] space-y-6 text-white"
      >
        <h2 className="text-3xl font-extrabold text-center text-white tracking-wide uppercase">
          Crear Cuenta
        </h2>

        {message && <p className="text-center text-red-400 font-medium animate-pulse">{message}</p>}

        <div className="flex justify-center">
          <div onClick={triggerFileInput} className="cursor-pointer">
            <img
              src={preview || '/Imagenes/default.jpg'}
              alt="Foto de perfil"
              className="h-28 w-28 object-cover rounded-full border-4 border-red-600 shadow-lg hover:opacity-80 transition"
            />
          </div>
          <input
            id="file-input"
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="hidden"
          />
        </div>

        <div className="space-y-1">
          <label htmlFor="name" className="text-sm text-red-400 font-semibold">Nombre</label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            required
            className="w-full px-4 py-2 bg-black border border-red-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 transition text-white"
          />
        </div>

        <div className="space-y-1">
          <label htmlFor="surname" className="text-sm text-red-400 font-semibold">Apellido</label>
          <input
            id="surname"
            type="text"
            value={surname}
            onChange={e => setSurname(e.target.value)}
            required
            className="w-full px-4 py-2 bg-black border border-red-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 transition text-white"
          />
        </div>

        <div className="space-y-1">
          <label htmlFor="email" className="text-sm text-red-400 font-semibold">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
            className="w-full px-4 py-2 bg-black border border-red-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 transition text-white"
          />
        </div>

        <div className="space-y-1">
          <label htmlFor="password" className="text-sm text-red-400 font-semibold">Contraseña</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
            className="w-full px-4 py-2 bg-black border border-red-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 transition text-white"
          />
        </div>

        <div className="space-y-1">
          <label htmlFor="passwordConfirmation" className="text-sm text-red-400 font-semibold">Confirmar Contraseña</label>
          <input
            id="passwordConfirmation"
            type="password"
            value={passwordConfirmation}
            onChange={e => setPasswordConfirmation(e.target.value)}
            required
            className="w-full px-4 py-2 bg-black border border-red-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 transition text-white"
          />
        </div>

        <button
          type="submit"
          className="w-full py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg shadow-lg transition"
        >
          Crear Cuenta
        </button>

        <div className="text-center text-sm text-gray-400">
          ¿Ya tienes una cuenta?{' '}
          <span
            onClick={() => router.push('/login')}
            className="text-red-500 hover:underline cursor-pointer"
          >
            Inicia sesión
          </span>
        </div>
      </form>
    </div>
  );
}
