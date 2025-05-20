"use client";
import Cookies from "js-cookie";

interface ResumenProps {
  cart?: {
    id: number;
    qty: number;
    product: {
      id: number;
      name: string;
      price: number | string;
    };
  }[];
}

export default function Resumen({ cart = [] }: ResumenProps) {
  const subtotal = cart.reduce((acc, item) => {
    const price = Number(item.product?.price ?? 0);
    return acc + price * item.qty;
  }, 0);

  const gestion: number = 0;
  const total = subtotal + gestion;

  const handleCheckout = async () => {
    try {
      const token = Cookies.get("token");
      const response = await fetch("http://localhost:8000/api/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          items: cart.map((item) => ({
            id: item.product.id,
            name: item.product.name,
            price: item.product.price,
            quantity: item.qty,
          })),
        }),
      });

      const contentType = response.headers.get("content-type");

      if (!contentType?.includes("application/json")) {
        const text = await response.text();
        console.error("Respuesta no JSON:", text);
        alert("Error inesperado: el servidor no devolvió JSON.");
        return;
      }

      const data = await response.json();

      if (response.status === 403 && data.redirect) {
        window.location.href = data.redirect;
        return;
      }
      if (data.url) {
        window.location.href = data.url;
      } else {
        alert("Error: No se recibió una URL de Stripe.");
      }
    } catch (error) {
      console.error("Error al procesar el pago:", error);
      alert("Hubo un error al intentar finalizar la compra.");
    }
  };

  return (
    <div className="bg-black border border-red-500 p-6 rounded-lg shadow-md w-full">
      <h2 className="text-lg font-semibold text-white">Sumario</h2>

      <div className="flex justify-between text-gray-200 mt-2">
        <span>Subtotal</span>
        <span>{subtotal.toFixed(2)} €</span>
      </div>

      <div className="flex justify-between text-gray-200 mt-1">
        <span>Gestión</span>
        <span>{gestion === 0 ? "Gratis" : `${gestion.toFixed(2)} €`}</span>
      </div>

      <hr className="my-2 border-gray-700" />

      <div className="flex justify-between text-lg font-bold text-white">
        <span>Total</span>
        <span>{total.toFixed(2)} €</span>
      </div>

      <button
        onClick={handleCheckout}
        className="w-full bg-red-600 text-white py-2 mt-4 rounded-lg hover:bg-red-700"
      >
        Finalizar compra
      </button>
    </div>
  );
}