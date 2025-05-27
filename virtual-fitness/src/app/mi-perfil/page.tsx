'use client';

import React, { useEffect, useRef, useState } from 'react';
import Cookies from 'js-cookie';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Package, Calendar } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';

interface User {
  id: number;
  name: string;
  surname: string;
  email: string;
  image: string | null;
}

interface Booking {
  id: number;
  start_time: string;
  status: string;
  notes: string | null;
  coach_name: string | null;
  isCancelable: boolean;
}

interface Order {
  id: number;
  total: string;
  status: string;
  payment_status: string;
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
  const [activeTab, setActiveTab] = useState<'perfil' | 'pedidos' | 'reservas'>('perfil');

  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loadingBookings, setLoadingBookings] = useState(false);

  const [orders, setOrders] = useState<Order[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(false);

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

  const fetchBookings = async () => {
    const token = Cookies.get('token');
    if (!token) return;

    setLoadingBookings(true);
    try {
      const res = await fetch(`${API_URL}/userBookings`, {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/json',
        },
      });

      if (!res.ok) throw new Error('Error al obtener reservas');

      const data = await res.json();
      setBookings(data);
    } catch (error) {
      toast.error('No se pudieron cargar las reservas');
    } finally {
      setLoadingBookings(false);
    }
  };

  const fetchOrders = async () => {
    const token = Cookies.get('token');
    if (!token) return toast.error('No autorizado');

    try {
      setLoadingOrders(true);
      const res = await fetch(`${API_URL}/orders/user`, {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/json',
        },
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Error al obtener pedidos');
      setOrders(data);
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setLoadingOrders(false);
    }
  };

  useEffect(() => {
    if (activeTab === 'reservas') {
      fetchBookings();
    } else if (activeTab === 'pedidos') {
      fetchOrders();
    }
  }, [activeTab]);

  const handleCancel = async (id: number) => {
    const token = Cookies.get('token');
    if (!token) return toast.error('No autorizado');

    try {
      const res = await fetch(`${API_URL}/bookings/cancel/${id}`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/json',
        },
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Error al cancelar la reserva');

      toast.success(data.message);
      fetchBookings();
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (password && password !== passwordConfirmation) {
      toast.error('Las contraseñas no coinciden');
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
      toast.success(result.message);
    } catch (err: any) {
      toast.error(err.message);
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
    <div className="flex flex-col pt-[100px] items-center justify-center min-h-screen px-4 bg-black">
      <Toaster position="top-right" />
      <div className="w-full max-w-4xl bg-[#121212] text-white p-6 sm:p-8 rounded-3xl shadow-[0_8px_30px_rgba(255,0,0,0.3)] border border-red-700">
        <div className="flex flex-col sm:flex-row justify-around mb-6 border-b border-red-700 text-center sm:text-left">
          {[
            { label: 'Perfil', key: 'perfil', icon: <User className="w-5 h-5 mr-1" /> },
            { label: 'Pedidos', key: 'pedidos', icon: <Package className="w-5 h-5 mr-1" /> },
            { label: 'Reservas', key: 'reservas', icon: <Calendar className="w-5 h-5 mr-1" /> },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as typeof activeTab)}
              className={`py-2 px-4 text-lg font-semibold transition flex items-center justify-center sm:justify-start ${activeTab === tab.key
                  ? 'border-b-4 border-red-500 text-white'
                  : 'text-red-400'
                }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'perfil' && (
            <motion.div key="perfil" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
              <form onSubmit={handleSubmit} className="space-y-6">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-center tracking-wide uppercase">Editar Perfil</h2>

                <div className="flex justify-center">
                  <div onClick={triggerFileInput} className="relative cursor-pointer group">
                    <img
                      src={preview || '/Imagenes/default.jpg'}
                      alt="Perfil"
                      className="h-24 w-24 sm:h-32 sm:w-32 rounded-full object-cover border-4 border-red-500 shadow-xl transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 bg-black bg-opacity-60 text-xs text-white px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition">
                      Cambiar imagen
                    </span>
                  </div>
                  <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
                </div>

                {[{ label: 'Nombre', value: name, setValue: setName },
                { label: 'Apellido', value: surname, setValue: setSurname },
                { label: 'Email', value: email, setValue: setEmail }].map(({ label, value, setValue }) => (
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
                  <button type="submit" className="w-full py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg shadow-lg transition">
                    Guardar Cambios
                  </button>
                  <button type="button" onClick={handleLogout} className="w-full py-3 bg-white text-black hover:bg-gray-200 font-semibold rounded-lg shadow-md transition">
                    Cerrar Sesión
                  </button>
                </div>
              </form>
            </motion.div>
          )}

          {activeTab === 'pedidos' && (
            <motion.div key="pedidos" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="text-center">
              <h3 className="text-2xl font-bold mb-4 text-red-500">Tus Pedidos</h3>
              {loadingOrders ? (
                <p className="text-red-400 font-semibold">Cargando pedidos...</p>
              ) : orders.length === 0 ? (
                <p className="text-gray-400">No tienes pedidos aún.</p>
              ) : (
                <ul className="w-full max-w-xl mx-auto space-y-4">
                  {orders.map((order) => (
                    <li key={order.id} className="bg-[#1f1f1f] border border-red-600 rounded-xl p-5 shadow-lg flex flex-col gap-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-red-400 font-semibold uppercase">
                          Pedido #{order.id}
                        </span>
                        <span className="text-xs font-bold uppercase bg-red-700 text-white px-3 py-1 rounded-full">
                          {order.status}
                        </span>
                      </div>
                      <p className="text-gray-300">
                        <strong>Total:</strong> ${order.total}
                      </p>
                      <p className="text-gray-400 italic">
                        <strong>Pago:</strong> {order.payment_status}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </motion.div>
          )}

          {activeTab === 'reservas' && (
            <motion.div key="reservas" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="text-center">
              <h3 className="text-2xl sm:text-3xl font-bold mb-6 tracking-wide uppercase text-red-500">Tus Reservas</h3>
              {loadingBookings ? (
                <p className="text-red-400 font-semibold">Cargando reservas...</p>
              ) : bookings.length === 0 ? (
                <p className="text-gray-400">No tienes reservas aún.</p>
              ) : (
                <ul className="w-full max-w-xl mx-auto space-y-4">
                  {bookings.map((booking) => (
                    <li key={booking.id} className="bg-[#1f1f1f] border border-red-600 rounded-xl p-5 shadow-lg hover:shadow-red-700 transition-shadow flex flex-col gap-3">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-red-400 font-semibold uppercase tracking-wider">
                          {new Date(booking.start_time).toLocaleDateString(undefined, {
                            weekday: 'short',
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                          })}
                        </span>
                        <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${booking.status.toLowerCase() === 'completada'
                          ? 'bg-green-600 text-green-100'
                          : booking.status.toLowerCase() === 'cancelada'
                            ? 'bg-gray-600 text-gray-300'
                            : 'bg-red-600 text-red-100'
                          }`}>
                          {booking.status}
                        </span>
                      </div>

                      <p className="text-lg font-semibold text-white mb-1">
                        Coach: <span className="text-red-400">{booking.coach_name || 'No asignado'}</span>
                      </p>
                      <p className="text-gray-300 mb-1">
                        <strong>Hora:</strong>{' '}
                        {new Date(booking.start_time).toLocaleTimeString(undefined, {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </p>
                      <p className="text-gray-400 italic">{booking.notes ? `"${booking.notes}"` : 'Sin notas adicionales'}</p>

                      {booking.status.toLowerCase() === 'pendiente' && (
                        <div className="flex justify-end">
                          <button
                            onClick={() => handleCancel(booking.id)}
                            disabled={!booking.isCancelable}
                            className={`px-4 py-2 rounded-md font-semibold text-sm transition ${!booking.isCancelable
                              ? 'bg-gray-600 cursor-not-allowed text-gray-400'
                              : 'bg-red-600 hover:bg-red-700 text-white cursor-pointer'
                              }`}
                          >
                            Cancelar Reserva
                          </button>
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
