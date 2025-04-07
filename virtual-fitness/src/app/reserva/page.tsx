// src/app/reserva/page.tsx
import Link from "next/link";
import Image from "next/image";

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
    image: "/Imagenes/Entrenador1.avif",
    price: "45€",
    description: "Laura es especialista en entrenamiento funcional y nutrición deportiva. Ayuda a sus clientes a mejorar su resistencia y tonificación muscular.",
  },
  {
    id: "3",
    name: "Carlos",
    experience: "8 años de experiencia",
    image: "/Imagenes/Entrenador1.avif",
    price: "55€",
    description: "Carlos es un entrenador personal apasionado por el entrenamiento de fuerza y el acondicionamiento físico.",
  },
];

const Reserva = () => {
  return (
    <div className="pt-[100px] px-4 sm:px-8">
      <h1 className="text-3xl font-bold text-center text-white mb-8">Lista de Entrenadores</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {entrenadores.map((entrenador) => (
          <div
            key={entrenador.id}
            className="bg-white shadow-lg rounded-lg p-4 text-center hover:shadow-xl transition-all duration-300 flex flex-col justify-between h-[500px]"
          >
            <div className="w-full h-[200px] overflow-hidden mb-4">
              <Image
                className="object-cover w-full h-full rounded-lg"
                src={entrenador.image}
                alt={entrenador.name}
                height={200}
                width={200}
              />
            </div>
            <h3 className="text-xl font-semibold text-gray-800">{entrenador.name}</h3>
            <p className="text-sm text-gray-500 mt-2">{entrenador.experience}</p>
            <p className="text-sm text-gray-600 mt-2">{entrenador.description}</p>
            <p className="font-medium text-xl text-red-500 mt-4">{entrenador.price}</p>

            <Link href={`/reserva/${entrenador.id}`}>
              <div className="mt-6 inline-block px-6 py-3 bg-red-500 text-white rounded-lg hover:bg-red-700 transition-all duration-300">
                Reservar con {entrenador.name}
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Reserva;
