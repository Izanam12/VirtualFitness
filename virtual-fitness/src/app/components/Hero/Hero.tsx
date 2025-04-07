import React from "react";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-black via-black to-red-700 relative w-full min-h-screen flex items-center justify-center md:justify-start bg-cover md:bg-contain bg-center">
      <div className="relative text-white px-6 md:px-20 space-y-8 z-20">
        {/* Títulos */}
        <div className="space-y-4">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-200 leading-tight">
            POTENCIA TU
          </h1>
          <h1 className="text-4xl sm:text-5xl md:text-8xl font-extrabold text-gray-200 leading-tight">
            RENDIMIENTO
          </h1>
        </div>

        {/* Subtítulos */}
        <div>
          <span className="block text-lg sm:text-xl md:text-2xl mt-4 text-gray-300 leading-relaxed">
            Consigue los mejores suplementos y entrena con los expertos.
          </span>

          <p className="mt-4 text-base sm:text-lg md:text-xl text-gray-200">
            Compra suplementos de calidad y reserva entrenamientos
            personalizados <br /> en minutos.
          </p>
        </div>

        {/* Botones */}
        <div className="mt-8 flex flex-col sm:flex-row sm:space-x-4 space-y-4 sm:space-y-0">
          <a
            href="/productos"
            className="bg-red-500 hover:bg-red-600 text-center text-white py-3 px-8 text-lg sm:text-xl rounded-lg shadow-lg transition transform hover:scale-105 duration-300"
          >
            Comprar Productos
          </a>
          <a
            href="/reserva"
            className="bg-gray-800 hover:bg-gray-900 text-center text-white py-3 px-8 text-lg sm:text-xl rounded-lg shadow-lg transition transform hover:scale-105 duration-300"
          >
            Reservar Cita
          </a>
        </div>
      </div>

      {/* Imagen Hero */}
      <div className="absolute right-0 bottom-0 hidden lg:block">
        <Image
          src="/Imagenes/HeroImage.png"
          width={600}
          height={200}
          alt="Hero Image"
          className="object-cover"
        />
      </div>
    </section>
  );
}
