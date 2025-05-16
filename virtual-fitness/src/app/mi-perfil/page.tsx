'use client';

import React, { useEffect, useRef, useState } from 'react';
import Cookies from 'js-cookie';
import { useRouter } from 'next/navigation';

interface User {
  id: number;
  name: string;
  surname: string;
  email: string;
  image: string | null;
}

export default function EditProfilePage() {
  const [user, setUser] = useState<User | null>(null);
  const [name, setName] = useState('');
  const [surname, setSurname] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [message, setMessage] = useState('');
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const API_URL = process.env.NEXT_PUBLIC_API_URL!;

  useEffect(() => {
    const fetchUser = async () => {
      const token = Cookies.get('token');
      if (!token) return router.push('/login');

      try {
        const res = await fetch(`${API_URL}/user`, {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: 'application/json',
          },
        });

        if (!res.ok) throw new Error('No autorizado');

        const data = await res.json();
        setUser(data);
        setName(data.name);
        setSurname(data.surname);
        setEmail(data.email);
        setPreview(data.image || '/Imagenes/default.jpg');
      } catch {
        router.push('/login');
      }
    };

    fetchUser();
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (password && password !== passwordConfirmation) {
      setMessage('Las contraseñas no coinciden');
      return;
    }

    const token = Cookies.get('token');
    if (!token) return;

    const formData = new FormData();
    formData.append('name', name);
    formData.append('surname', surname);
    formData.append('email', email);
    if (password) formData.append('password', password);
    if (image) formData.append('image', image);

    try {
      const res = await fetch(`${API_URL}/user/update`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/json',
        },
        body: formData,
      });

      const result = await res.json();
      if (!res.ok) throw new Error(result.message || 'Error al actualizar');
      setMessage(result.message);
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

  const triggerFileInput = () => fileInputRef.current?.click();

  const handleLogout = async () => {
    const token = Cookies.get('token');
    if (token) {
      try {
        await fetch(`${API_URL}/logout`, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: 'application/json',
          },
        });
      } catch (error) {
        console.error('Error al cerrar sesión en el backend:', error);
      }
    }

    Cookies.remove('token');
    router.push('/login');
  };

  if (!user) return <p className="text-center mt-10 text-white">Cargando...</p>;

  return (
    <div className="flex pt-[100px] items-center justify-center min-h-screen  px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-xl bg-[#121212] text-white p-10 rounded-3xl shadow-[0_8px_30px_rgba(255,0,0,0.3)] space-y-6 border border-red-700"
      >
        <h2 className="text-3xl font-extrabold text-center text-white tracking-wide uppercase">
          Editar Perfil
        </h2>

        {message && (
          <p className="text-center text-green-400 font-medium animate-pulse">{message}</p>
        )}

        <div className="flex justify-center">
          <div
            onClick={triggerFileInput}
            className="relative cursor-pointer group"
          >
            <img
              src={preview || '/Imagenes/default.jpg'}
              alt="Perfil"
              className="h-32 w-32 rounded-full object-cover border-4 border-red-500 shadow-xl transition-transform duration-300 group-hover:scale-105"
            />
            <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 bg-black bg-opacity-60 text-xs text-white px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition">
              Cambiar imagen
            </span>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="hidden"
          />
        </div>

        {/* Campos de texto */}
        {[
          { label: 'Nombre', value: name, setValue: setName },
          { label: 'Apellido', value: surname, setValue: setSurname },
          { label: 'Email', value: email, setValue: setEmail },
        ].map(({ label, value, setValue }) => (
          <div className="space-y-1" key={label}>
            <label className="text-sm text-red-400 font-semibold">{label}</label>
            <input
              type={label === 'Email' ? 'email' : 'text'}
              value={value}
              onChange={e => setValue(e.target.value)}
              className="w-full px-4 py-2 bg-black border border-red-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 transition text-white"
            />
          </div>
        ))}

        <div className="space-y-1">
          <label className="text-sm text-red-400 font-semibold">Nueva Contraseña</label>
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="Deja en blanco si no la cambias"
            className="w-full px-4 py-2 bg-black border border-red-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 transition text-white"
          />
        </div>

        {password && (
          <div className="space-y-1">
            <label className="text-sm text-red-400 font-semibold">Repetir Contraseña</label>
            <input
              type="password"
              value={passwordConfirmation}
              onChange={e => setPasswordConfirmation(e.target.value)}
              className="w-full px-4 py-2 bg-black border border-red-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 transition text-white"
            />
          </div>
        )}

        <div className="flex flex-col gap-3 pt-2">
          <button
            type="submit"
            className="w-full py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg shadow-lg transition"
          >
            Guardar Cambios
          </button>

          <button
            type="button"
            onClick={handleLogout}
            className="w-full py-3 bg-white text-black hover:bg-gray-200 font-semibold rounded-lg shadow-md transition"
          >
            Cerrar Sesión
          </button>
        </div>
      </form>
    </div>
  );
}
