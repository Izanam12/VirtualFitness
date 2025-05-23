'use client';

import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import '../../globals.css';

const Profesional = () => {
  const { id } = useParams();
  const [coach, setCoach] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [availableHours, setAvailableHours] = useState([]);

  useEffect(() => {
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
  }, [id]);

  const handleDateChange = async (date: Date) => {
    setSelectedDate(date);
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
    console.log(coach.work_days);
    return !isWorkingDay || isHoliday;
  };

  if (!coach) {
    return <div className="pt-[100px] text-center text-white">Cargando información del entrenador...</div>;
  }

  return (
    <div className="pt-[100px] flex flex-col sm:flex-row gap-6 justify-center items-center">
      {/* Imagen del entrenador */}
      <div className="sm:w-[350px] w-[300px] h-[350px] relative">
        <Image
          className="rounded-lg shadow-xl hover:scale-105 transition-transform duration-500 object-cover w-full h-full"
          src={coach.user?.image || '/Imagenes/default-coach.avif'}
          alt={`${coach.user?.name}, entrenador personal`}
          height={350}
          width={350}
        />
      </div>

      {/* Información del entrenador */}
      <div className="flex-1 max-w-2xl border border-gray-300 rounded-lg p-8 mx-4 sm:mx-0 mt-[-80px] sm:mt-0 bg-white shadow-lg">
        <div>
          <p className="text-3xl font-semibold text-gray-800">{`${coach.user?.name} ${coach.user?.surname}`}</p>
          <div className="flex items-center gap-2 text-sm text-gray-500 mt-2">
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
          <Calendar
            onChange={handleDateChange}
            value={selectedDate}
            minDate={new Date()}
            tileDisabled={isDayDisabled}
          />

          {/* Horas disponibles directamente debajo */}
          {selectedDate && (
            <div className="mt-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-2">
                Horas disponibles para {selectedDate.toLocaleDateString()}:
              </h2>
              <div className="grid grid-cols-2 gap-4">
                {availableHours.length > 0 ? (
                  availableHours.map((hour, index) => (
                    <button
                      key={index}
                      className={`py-2 px-4 rounded ${
                        hour.available
                          ? 'bg-green-500 text-white'
                          : 'bg-gray-300 text-gray-700 cursor-not-allowed'
                      }`}
                      disabled={!hour.available}
                    >
                      {hour.time}
                    </button>
                  ))
                ) : (
                  <p className="text-sm text-gray-500 col-span-2">No hay disponibilidad para este día.</p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profesional;
