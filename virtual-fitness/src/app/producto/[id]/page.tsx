"use client";

import React, { use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Cookies from "js-cookie";
import { toast } from "sonner";

const API_URL = process.env.NEXT_PUBLIC_API_URL!;

export default function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params); // 👈 Desempaquetar correctamente la Promise

  const [product, setProduct] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`${API_URL}/product/${id}`);

        if (!res.ok) {
          router.push("/404");
          return;
        }

        const data = await res.json();
        setProduct(data);
      } catch (error) {
        console.error("Error al cargar el producto", error);
        router.push("/404");
      }
    };

    fetchProduct();
  }, [id, router]);

  const handleAddToCart = async () => {
    const token = Cookies.get("token");

    if (!token) {
      toast.error("Debes iniciar sesión para añadir al carrito");
      router.push("/login");
      return;
    }

    try {
      const res = await fetch(`${API_URL}/cart/add/${product.id}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ qty: 1 }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || "Error al agregar al carrito");
      }

      toast.success(`${product.name} agregado al carrito`);
    } catch (error: any) {
      toast.error(error.message || "Error inesperado");
    }
  };

  if (!product) {
    return (
      <div className="pt-[100px] text-center text-lg text-gray-600">
        Cargando producto...
      </div>
    );
  }

  return (
    <div className="pt-[100px] min-h-screen flex justify-center items-center ">
      <div className="flex flex-col md:flex-row items-center bg-white w-full max-w-4xl p-8 rounded-2xl shadow-2xl">
        <div className="relative w-full md:w-1/2 flex justify-center">
          <Image
            src={
              product.image && product.image !== "null" && product.image !== ""
                ? `http://localhost:8000/storage/${product.image}`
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
            <button
              onClick={handleAddToCart}
              className="bg-red-600 text-white py-3 px-6 rounded-xl text-lg font-medium hover:bg-red-700 transition-all shadow-md"
            >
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
