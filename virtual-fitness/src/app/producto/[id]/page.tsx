import { notFound } from "next/navigation";
import Image from "next/image";

const API_URL = process.env.API_URL || "http://localhost:8000/api";

export default async function ProductPage({ params }: { params: { id: string } }) {
  const res = await fetch(`${API_URL}/product/${params.id}`);

  if (!res.ok) return notFound();

  const product = await res.json();

  return (
    <div className="pt-[100px] min-h-screen flex justify-center items-center ">
      <div className="flex flex-col md:flex-row items-center bg-white w-full max-w-4xl p-8 rounded-2xl shadow-2xl">
        <div className="relative w-full md:w-1/2 flex justify-center">
          <Image
            src={
              product.image && product.image !== "null" && product.image !== ""
                ? product.image
                : "/Imagenes/default-product.jpg"
            }
            alt={product.name}
            width={500}
            height={500}
            className="rounded-2xl shadow-md object-cover"
          />
        </div>
        <div className="md:w-1/2 p-6 text-center md:text-left">
          <h1 className="text-gray-900 text-4xl font-extrabold mb-4">
            {product.name}
          </h1>
          <p className="text-gray-700 text-2xl font-semibold">
            ${product.price}
          </p>
          <p className="text-gray-600 mt-4 leading-relaxed">
            {product.description}
          </p>
          <div className="mt-6 flex justify-center md:justify-start space-x-4">
            <button className="bg-red-600 text-white py-3 px-6 rounded-xl text-lg font-medium hover:bg-red-700 transition-all shadow-md">
              Añadir al carrito
            </button>
            <button className="bg-black text-white py-3 px-6 rounded-xl text-lg font-medium hover:bg-gray-800 transition-all shadow-md">
              Comprar ya
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
