'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Minus, Plus, X } from 'lucide-react';

export interface Product {
  id: number;
  name: string;
  price: string;
  image: string;
  category: string;
  description: string;
}

export const products: Product[] = [
  { id: 1, image: "/Imagenes/test.png", name: "Creatine Monohydrate - 300g", price: "29,90 €", category: "CREATINA", description:"Creatina Monohidratada para mejorar el rendimiento en entrenamientos de alta intensidad y fuerza." },
  { id: 2, image: "/Imagenes/test.png", name: "Protein Whey - 1700g", price: "32,99 €", category: "PROTEÍNA", description:"Proteína Whey de alta calidad, ideal para aumentar la masa muscular y la recuperación post-entrenamiento." }
];

export default function ProductList() {
  return (
    <div className="flex flex-col gap-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

function ProductCard({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="flex items-center justify-between bg-black border border-red-500 p-10 rounded-lg shadow-md w-full">
      <div className="flex items-center gap-4 w-3/4">
        <div className="relative w-24 h-24">
          <Image
            src={product.image}
            alt={product.name}
            layout="fill"
            objectFit="cover"
            className="rounded-lg"
          />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-white">{product.name}</h2>
          <div className="flex items-center mt-2">
            <button
              className="p-2 bg-red-500 rounded-md"
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
            >
              <Minus size={16} />
            </button>
            <span className="px-4 text-lg font-medium text-white">{quantity.toString().padStart(2, '0')}</span>
            <button
              className="p-2 bg-red-500 rounded-md"
              onClick={() => setQuantity(quantity + 1)}
            >
              <Plus size={16} />
            </button>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-4 w-1/4 justify-end">
        <span className="text-xl font-bold text-white">{product.price}</span>
        <button className="text-gray-400 hover:text-red-500">
          <X size={20} />
        </button>
      </div>
    </div>
  );
}