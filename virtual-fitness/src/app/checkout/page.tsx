'use client';

import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";
import Carrito from "./components/carrito";
import Resumen from "./components/resumen";

const API_URL = process.env.NEXT_PUBLIC_API_URL!;

export default function Checkout() {
  const [cart, setCart] = useState([]);
  const router = useRouter();

  useEffect(() => {
    const token = Cookies.get("token");
    if (!token) {
      router.push("/login");
      return;
    }

    const fetchCart = async () => {
      try {
        const res = await fetch(`${API_URL}/cart`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        if (!res.ok) throw new Error("Error al cargar carrito");
        const data = await res.json();
        setCart(data);
      } catch (err) {
        console.error("Error:", err);
      }
    };

    fetchCart();
  }, [router]);

  return (
    <div className="pt-[100px] px-4 sm:px-8 md:px-20 py-10">
      <h1 className="text-2xl font-bold text-white text-center sm:text-left">TU CARRITO</h1>
      <p className="text-gray-200 mb-5 text-center sm:text-left">{cart.length} producto(s)</p>

      <div className="flex flex-col lg:flex-row gap-6">
        <div className="w-full lg:w-3/5">
          <Carrito cart={cart} setCart={setCart} />
        </div>
        <div className="w-full lg:w-2/5">
          <Resumen cart={cart} />
        </div>
      </div>
    </div>
  );
}
