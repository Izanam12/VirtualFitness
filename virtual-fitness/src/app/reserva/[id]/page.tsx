'use client';

import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import Cookies from 'js-cookie';
import { motion, AnimatePresence } from 'framer-motion';
import '../../globals.css';

const Profesional = () => {
  const { id } = useParams();
  const router = useRouter();

  const [coach, setCoach] = useState<any>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [availableHours, setAvailableHours] = useState<any[]>([]);
  const [selectedHour, setSelectedHour] = useState<string | null>(null);
  const [hourPage, setHourPage] = useState(0);
  const [modal, setModal] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const HOURS_PER_PAGE = 6;

  useEffect(() => {
    const token = Cookies.get('token');
    if (!token) {
      router.push('/login');
      return;
    }

    const fetchCoach = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/coaches/${id}`);
        const data = await res.json();
        setCoach(data);
      } catch (error) {
        console.error('Error al obtener la información del entrenador:', error);
      }
    };

    fetchCoach();
  }, [id, router]);

  const handleDateChange = async (date: Date) => {
    setSelectedDate(date);
    setSelectedHour(null);
    setHourPage(0);

    try {
      const formattedDate = date.toLocaleDateString('en-CA');
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/coaches/${id}/available-hours?date=${formattedDate}`);
      const data = await res.json();
      setAvailableHours(data.available_hours);
    } catch (error) {
      console.error('Error al obtener las horas disponibles:', error);
    }
  };

  const isDayDisabled = ({ date }: { date: Date }) => {
    if (!coach) return true;
    const day = date.toLocaleDateString('en-US', { weekday: 'long' }).toLowerCase();
    const iso = date.toLocaleDateString('en-CA');
    const isHoliday = coach.holidays?.includes(iso);
    const isWorkingDay = coach.work_days?.includes(day);
    return !isWorkingDay || isHoliday;
  };

  const handleReservation = async (hour: string) => {
    setSelectedHour(hour);

    if (!selectedDate || !coach) return;

    const datetime = new Date(selectedDate);
    const [hours, minutes] = hour.split(':');
    datetime.setHours(parseInt(hours));
    datetime.setMinutes(parseInt(minutes));
    datetime.setSeconds(0);

    const payload = {
      coach_id: coach.id,
      start_time: datetime.toISOString(),
    };

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/bookings/new`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${Cookies.get('token')}`,
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const error = await res.json();
        setModal({
          type: 'error',
          message: `❌ ${error.error || 'No se pudo reservar.'}`,
        });
        return;
      }

      setModal({
        type: 'success',
        message: '✅ ¡Reserva realizada con éxito!',
      });
      handleDateChange(selectedDate);
    } catch (error) {
      console.error('Error al hacer la reserva:', error);
      setModal({
        type: 'error',
        message: '❌ Error al hacer la reserva.',
      });
    }
  };

  if (!coach) {
    return <div className="pt-[100px] text-center text-white">Cargando información del entrenador...</div>;
  }

  return (
    <>
      <div className="pt-[100px] px-4 sm:px-6 md:px-10 flex flex-col sm:flex-row gap-6 justify-center items-start">
        {/* Imagen */}
        <div className="sm:w-[350px] w-full h-[350px] relative">
          <Image
            className="rounded-lg shadow-xl hover:scale-105 transition-transform duration-500 object-cover w-full h-full"
            src={coach.user?.image || '/Imagenes/default-coach.avif'}
            alt={`${coach.user?.name}, entrenador personal`}
            height={350}
            width={350}
          />
        </div>

        {/* Información */}
        <div className="flex-1 w-full max-w-2xl border border-gray-300 rounded-lg p-6 sm:p-8 mt-4 sm:mt-0 bg-white shadow-lg">
          <div>
            <p className="text-2xl sm:text-3xl font-semibold text-gray-800">
              {`${coach.user?.name} ${coach.user?.surname}`}
            </p>
            <div className="flex flex-wrap items-center gap-2 text-sm text-gray-500 mt-2">
              <p>Entrenador Personal</p>
              <span className="py-1 px-3 border text-xs rounded-full text-gray-700 bg-gray-100">
                {coach.experience} años de experiencia
              </span>
            </div>
          </div>

          <div className="mt-4">
            <p className="text-lg font-medium text-gray-800">Sobre {coach.user?.name}</p>
            <p className="text-sm text-gray-600 mt-2 leading-relaxed">{coach.description}</p>
          </div>

          <p className="font-semibold text-xl text-gray-800 mt-6">
            Precio por cita: <span className="text-red-500">{coach.fee}€</span>
          </p>

          <div className="mt-6">
            <p className="text-lg font-medium text-gray-800 mb-2">Selecciona una fecha para reservar:</p>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              <Calendar
                onChange={handleDateChange}
                value={selectedDate}
                minDate={new Date()}
                tileDisabled={isDayDisabled}
                className="react-calendar"
              />
            </motion.div>

            <AnimatePresence mode="wait">
              {selectedDate && (
                <motion.div
                  key={selectedDate.toISOString()}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4 }}
                  className="mt-6"
                >
                  <h2 className="text-lg font-semibold text-gray-800 mb-2">
                    Horas disponibles para {selectedDate.toLocaleDateString()}:
                  </h2>

                  {availableHours.length > 0 ? (
                    <div className="flex items-center justify-center gap-2">
                      {/* Botón izquierda */}
                      <button
                        onClick={() => setHourPage((prev) => Math.max(prev - 1, 0))}
                        className="w-8 h-8 rounded-full bg-white text-black border shadow flex items-center justify-center disabled:opacity-50"
                        disabled={hourPage === 0}
                      >
                        &#x276E;
                      </button>

                      {/* Contenedor con animación */}
                      <div className="overflow-hidden w-full max-w-md">
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={hourPage}
                            initial={{ x: 100, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ x: -100, opacity: 0 }}
                            transition={{ duration: 0.4 }}
                            className="flex gap-2 justify-center"
                          >
                            {availableHours
                              .slice(hourPage * HOURS_PER_PAGE, (hourPage + 1) * HOURS_PER_PAGE)
                              .map((hour, index) => (
                                <motion.button
                                  whileTap={{ scale: 0.95 }}
                                  whileHover={{ scale: 1.05 }}
                                  key={index}
                                  onClick={() => handleReservation(hour.time)}
                                  className={`px-4 py-2 rounded-lg border text-sm font-semibold transition whitespace-nowrap ${
                                    hour.available
                                      ? 'hover:bg-gray-100 text-black'
                                      : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                                  } ${hour.time === selectedHour ? 'bg-cyan-700 text-white shadow-md' : ''}`}
                                  disabled={!hour.available}
                                >
                                  {hour.time}
                                </motion.button>
                              ))}
                          </motion.div>
                        </AnimatePresence>
                      </div>

                      {/* Botón derecha */}
                      <button
                        onClick={() =>
                          setHourPage((prev) =>
                            (prev + 1) * HOURS_PER_PAGE < availableHours.length ? prev + 1 : prev
                          )
                        }
                        className="w-8 h-8 rounded-full bg-white text-black border shadow flex items-center justify-center disabled:opacity-50"
                        disabled={(hourPage + 1) * HOURS_PER_PAGE >= availableHours.length}
                      >
                        &#x276F;
                      </button>
                    </div>
                  ) : (
                    <p className="text-sm text-gray-500 mt-2">No hay disponibilidad para este día.</p>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* ✅ MODAL DE CONFIRMACIÓN */}
      <AnimatePresence>
        {modal && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center"
          >
            <div className="bg-white rounded-xl shadow-xl p-6 max-w-sm w-full text-center">
              <h2
                className={`text-xl font-semibold mb-4 ${
                  modal.type === 'error' ? 'text-red-600' : 'text-green-600'
                }`}
              >
                {modal.type === 'error' ? 'Error' : 'Reserva exitosa'}
              </h2>
              <p className="text-gray-700 mb-6">{modal.message}</p>
              <button
                onClick={() => setModal(null)}
                className="px-4 py-2 rounded-md bg-gray-800 text-white hover:bg-gray-900 transition"
              >
                Cerrar
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Profesional;
