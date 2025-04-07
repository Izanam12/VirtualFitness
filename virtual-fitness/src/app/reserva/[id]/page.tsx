'use client'
// src/app/reserva/[id]/page.tsx
import { useParams } from "next/navigation";  // Usar 'next/navigation' en Next.js 13+
import Image from "next/image";

// Datos simulados de los entrenadores (en una aplicación real, estos datos pueden provenir de una API o base de datos)
const entrenadores = [
  {
    id: "1",
    name: "Manolo",
    experience: "10 años de experiencia",
    image: "/Imagenes/Entrenador1.avif",
    price: "50€",
    description: "Manolo es un entrenador personal con más de 10 años de experiencia ayudando a personas de todas las edades y niveles de fitness a alcanzar sus metas.",
  },
  {
    id: "2",
    name: "Laura",
    experience: "5 años de experiencia",
    image: "/Imagenes/AboutUs2.png",
    price: "45€",
    description: "Laura es especialista en entrenamiento funcional y nutrición deportiva. Ayuda a sus clientes a mejorar su resistencia y tonificación muscular.",
  },
  {
    id: "3",
    name: "Carlos",
    experience: "8 años de experiencia",
    image: "/Imagenes/AboutUs2.png",
    price: "55€",
    description: "Carlos es un entrenador personal apasionado por el entrenamiento de fuerza y el acondicionamiento físico.",
  },
];

const Profesional = () => {
  const { id } = useParams();  // Obtener el id de la URL usando useParams() en Next.js 13+

  // Buscar el entrenador con el id correspondiente
  const entrenador = entrenadores.find((ent) => ent.id === id);

  // Si no se encuentra el entrenador, muestra un mensaje de error
  if (!entrenador) {
    return <div>Entrenador no encontrado</div>;
  }

  return (
    <div className="pt-[100px] flex flex-col sm:flex-row gap-6 justify-center items-center">
      {/* Image Section */}
      <div className="sm:w-[350px] w-[300px] h-[350px] relative">
        <Image
          className="rounded-lg shadow-xl hover:scale-105 transition-transform duration-500 object-cover w-full h-full"
          src={entrenador.image}
          alt={`${entrenador.name}, entrenador personal`}
          height={350}
          width={350}
        />
      </div>

      {/* Trainer Info Section */}
      <div className="flex-1 max-w-2xl border border-gray-300 rounded-lg p-8 mx-4 sm:mx-0 mt-[-80px] sm:mt-0 bg-white shadow-lg">
        <div>
          <p className="text-3xl font-semibold text-gray-800">{entrenador.name}</p>
          <div className="flex items-center gap-2 text-sm text-gray-500 mt-2">
            <p>Entrenador Personal</p>
            <button className="py-1 px-3 border text-xs rounded-full text-gray-700 hover:bg-gray-200">
              {entrenador.experience}
            </button>
          </div>
        </div>

        <div className="mt-4">
          <p className="text-lg font-medium text-gray-800">Sobre {entrenador.name}</p>
          <p className="text-sm text-gray-600 mt-2 leading-relaxed">
            {entrenador.description}
          </p>
        </div>

        <p className="font-semibold text-xl text-gray-800 mt-6">
          Precio por cita: <span className="text-red-500">{entrenador.price}</span>
        </p>

        <div className="mt-6">
          <button className="w-full sm:w-auto py-3 px-6 bg-red-500 text-white font-semibold rounded-lg hover:bg-red-700 transition duration-300">
            Reservar cita
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profesional;
