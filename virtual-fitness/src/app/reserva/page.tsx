"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

const ClientReserva = () => {
  const [coaches, setCoaches] = useState<any[]>([]);

  useEffect(() => {
    const fetchCoaches = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/coaches/full`);
        const coachesData = await res.json();

        console.log("Coaches completos recibidos:", coachesData);

        const processed = coachesData.map((coach: any) => ({
          id: coach.id, // ✅ Usamos la ID del coach, no del usuario
          name: `${coach.user?.name}`,
          experience: coach.experience ? `${coach.experience} años de experiencia` : "Experiencia no disponible",
          image: coach.user?.image || "/Imagenes/default-coach.avif",
          price: coach.fee ? `${coach.fee}€` : "Precio no disponible",
          description: coach.description || "Descripción no disponible",
        }));

        setCoaches(processed);
      } catch (error) {
        console.error("Error al obtener entrenadores:", error);
      }
    };

    fetchCoaches();
  }, []);

  if (coaches.length === 0) {
    return <p className="text-white text-center pt-[120px]">Cargando entrenadores...</p>;
  }

  return (
    <div className="pt-[120px] px-4 sm:px-8">
      <div className="flex flex-wrap justify-center gap-8">
        {coaches.map((coach) => (
          <div
            key={coach.id}
            className="bg-white shadow-lg rounded-lg p-4 text-center hover:shadow-xl transition-all duration-300 flex flex-col w-full sm:w-[300px] max-w-[350px]"
          >
            {/* Imagen centrada y contenida */}
            <div className="w-full h-[250px] flex items-center justify-center mb-4">
              <Image
                className="object-contain h-full w-auto rounded-lg"
                src={coach.image}
                alt={coach.name}
                height={250}
                width={250}
              />
            </div>

            {/* Contenido */}
            <div className="flex-grow flex flex-col">
              <h3 className="text-xl font-semibold text-gray-800">{coach.name}</h3>
              <p className="text-sm text-gray-500 mt-2">{coach.experience}</p>
              <p className="text-sm text-gray-600 mt-2">{coach.description}</p>
              <p className="font-medium text-xl text-red-500 mt-4">{coach.price}</p>
            </div>

            {/* Botón */}
            <div className="mt-6">
              <Link href={`/reserva/${coach.id}`}>
                <div className="inline-block px-6 py-3 bg-red-500 text-white rounded-lg hover:bg-red-700 transition-all duration-300">
                  Reservar con {coach.name}
                </div>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ClientReserva;
