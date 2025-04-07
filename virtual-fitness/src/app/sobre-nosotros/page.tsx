import Image from "next/image";


export default function Nosotros() {
  return (
    <div className="pt-[100px] bg-black text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-red-500 text-2xl font-bold text-center mb-4">
          ¿QUIÉNES SOMOS?
        </h2>
        <p className="text-center mb-6">
          Somos una empresa especializada en Nutrición y Suplementación deportiva
          con una experiencia de más de 15 años.
        </p>
        <p className="text-center mb-6">
          Nuestra tienda está ubicada en c/ Rosellón, 64 de Sant Boi de
          Llobregat. Nuestro objetivo es ayudar a las personas que acuden a
          nuestros centros a conseguir sus metas.
        </p>
        <hr className="border-gray-600 my-6" />

        <div className="flex flex-col md:flex-row items-center mb-6">
          <Image
            src="/Imagenes/AboutUs1.png"
            alt="Fitness"
            width={500}
            height={500}
            className="w-full md:w-1/2 rounded-lg"
          />
          <div className="md:ml-6 mt-4 md:mt-0">
            <h2 className="text-red-500 text-2xl font-bold">¿POR QUÉ NOSOTROS?</h2>
            <p className="mt-4">
              Nuestros productos están indicados para todo tipo de deportistas y
              para aquellos que buscan mejorar su forma física y su salud.
            </p>
            <p className="mt-2">
              Trabajamos con las marcas de mayor calidad del mercado para
              ofrecer a nuestros clientes los mejores productos a un precio
              competitivo.
            </p>
            <p className="mt-2">
              Disponemos de Preparador Físico y Asesor dietético para todos
              aquellos que buscan un seguimiento personalizado de entreno y
              alimentación.
            </p>
          </div>
        </div>

        <hr className="border-gray-600 my-6" />

        <div className="flex flex-col md:flex-row-reverse items-center">
          <Image
            src="/Imagenes/AboutUs2.png"
            alt="Dumbbell"
            width={500}
            height={500}
            className="w-full md:w-1/2 rounded-lg"
          />
          <div className="md:mr-6 mt-4 md:mt-0">
            <h2 className="text-red-500 text-2xl font-bold">¡PIDE CITA AHORA!</h2>
            <p className="mt-4">
              Si estáis buscando un asesoramiento de calidad, una atención
              cercana y profesional, así como los mejores productos de primera
              categoría, os invitamos a visitar nuestros centros.
            </p>
            <p className="mt-2">
              Nuestro equipo estará encantado de recibiros, resolver vuestras
              dudas y ofreceros la mejor experiencia de compra. ¡Os esperamos
              con los brazos abiertos!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
