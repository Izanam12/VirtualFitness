'use client';

import Image from "next/image";
import { Minus, Plus, X } from "lucide-react";
import { toast } from "sonner";
import Cookies from "js-cookie";

const API_URL = process.env.NEXT_PUBLIC_API_URL!;
const token = Cookies.get("token");

interface CartItem {
  id: number;
  product_id: number;
  qty: number;
  product: {
    id: number;
    name: string;
    price: number | string;
    image: string;
    stock: number;
    category: string;
    description: string;
  };
}

export default function Carrito({
  cart,
  setCart,
}: {
  cart: CartItem[];
  setCart: React.Dispatch<React.SetStateAction<CartItem[]>>;
}) {
  const handleQuantityChange = async (id: number, newQty: number) => {
    const validatedQty = Math.max(1, newQty);

    try {
      const res = await fetch(`${API_URL}/cart/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ qty: validatedQty }),
      });

      if (!res.ok) throw new Error("No se pudo actualizar cantidad");

      setCart((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, qty: validatedQty } : item
        )
      );
    } catch (error) {
      console.error("Error actualizando cantidad:", error);
    }
  };

  const handleRemoveItem = async (id: number) => {
    try {
      const res = await fetch(`${API_URL}/cart/remove/${id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) throw new Error("Error al eliminar el producto");

      setCart((prev) => prev.filter((item) => item.id !== id));
    } catch (error) {
      console.error("Error al eliminar:", error);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      {cart.map((item) => {
        const price = Number(item.product?.price ?? 0);
        const total = price * item.qty;

        return (
          <div
            key={item.id}
            className="flex flex-col sm:flex-row items-center justify-between bg-black border border-red-500 p-6 sm:p-8 rounded-lg shadow-md w-full"
          >
            {/* Producto y cantidad */}
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-3/4">
              <div className="relative w-24 h-24 shrink-0">
                <Image
                  src={
                    item.product.image &&
                    item.product.image !== "null" &&
                    item.product.image !== ""
                      ? `http://localhost:8000/storage/${item.product.image}`
                      : "/Imagenes/default-product.jpg"
                  }
                  alt={item.product.name}
                  layout="fill"
                  objectFit="cover"
                  className="rounded-lg"
                />
              </div>
              <div className="text-center sm:text-left">
                <h2 className="text-lg font-semibold text-white">
                  {item.product.name}
                </h2>
                <div className="flex justify-center sm:justify-start items-center mt-2 gap-2">
                  <button
                    className="p-2 bg-red-500 rounded-md"
                    onClick={() => handleQuantityChange(item.id, item.qty - 1)}
                  >
                    <Minus size={16} />
                  </button>
                  <span className="px-4 text-lg font-medium text-white">
                    {item.qty.toString().padStart(2, "0")}
                  </span>
                  <button
                    className="p-2 bg-red-500 rounded-md"
                    onClick={() => {
                      if (item.qty < item.product.stock) {
                        handleQuantityChange(item.id, item.qty + 1);
                      } else {
                        toast.error(
                          `Solo hay ${item.product.stock} unidades disponibles de ${item.product.name}`
                        );
                      }
                    }}
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>
            </div>

            {/* Precio y eliminar */}
            <div className="flex flex-col sm:flex-row justify-center sm:justify-end items-center gap-4 mt-4 sm:mt-0 w-full sm:w-1/4 text-center sm:text-right">
              <span className="text-xl font-bold text-white">
                {total.toFixed(2)}€
              </span>
              <button
                className="text-gray-400 hover:text-red-500"
                onClick={() => handleRemoveItem(item.id)}
              >
                <X size={20} />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
