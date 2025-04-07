import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { ShoppingBasket } from "lucide-react";
import { Product } from "@/data/productos"; 

interface OffersSectionProps {
  title: string;
  items: Product[];
}

const OffersSection: React.FC<OffersSectionProps> = ({ title, items }) => {
  return (
    <section className="list-section px-4 md:px-10 lg:px-20 py-10">
      <h2 className="text-2xl font-bold mb-6 text-white">{title}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-2 gap-6">
        {items.map((item) => (
          <div key={item.id} className="bg-white p-4 shadow-lg rounded-lg flex flex-col items-center">
            <Link href={`/producto/${item.id}`} className="w-full">
              <div className="relative w-full h-64 cursor-pointer">
                <Image 
                  src={item.image} 
                  alt={item.name} 
                  width={300}
                  height={300}
                  className="rounded-t-lg"
                />
              </div>
              <h3 className="mt-4 text-lg text-black font-semibold text-center">{item.name}</h3>
            </Link>
            <p className="text-black font-bold">{item.price}</p>
            <button 
              className="mt-4 flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition duration-300 cursor-pointer"
            >
              <ShoppingBasket className="w-5 h-5" />
              Agregar al Carrito
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default OffersSection;
  