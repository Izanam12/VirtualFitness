"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function VerificacionPedido() {
  const params = useParams();
  const id = params?.id as string;

  const [order, setOrder] = useState<any>(null);
  const [estado, setEstado] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const API_URL = process.env.NEXT_PUBLIC_API_URL_EXTERNAL;

  useEffect(() => {
    if (!id || !API_URL) return;

    fetch(`${API_URL}/admin/verificar/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setOrder(data);
        setEstado(data.estado);
        setLoading(false);
      })
      .catch(() => {
        setOrder(null);
        setLoading(false);
      });
  }, [id, API_URL]);

  const marcarEntregado = () => {
    const codigo = prompt("Introduce el código secreto para confirmar:");

    if (!codigo) {
      alert("❌ Código requerido.");
      return;
    }

    fetch(`${API_URL}/admin/verificar/${id}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ codigo }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setEstado(data.estado_actual);
          alert("✅ Pedido marcado como recogido.");
        } else {
          alert(`❌ Código incorrecto: ${data.message || "Verifica e inténtalo de nuevo."}`);
        }
      })
      .catch(() => {
        alert("❌ Error al procesar la solicitud.");
      });
  };

  if (loading)
    return (
      <p className="text-center text-lg text-gray-600 mt-10">
        Cargando pedido...
      </p>
    );

  if (!order)
    return (
      <p className="text-center text-lg text-red-600 mt-10">
        ❌ Pedido no encontrado
      </p>
    );

  return (
    <div className="pt-32 px-4">
      <div className="max-w-xl mx-auto bg-white rounded-xl shadow-lg p-6">
        <h1 className="text-2xl font-bold mb-4 text-gray-800">
          Pedido #{order.id}
        </h1>
        <p className="text-gray-700 mb-2">
          <span className="font-semibold">Cliente:</span> {order.cliente} ({order.email})
        </p>
        <p className="text-gray-700 mb-4">
          <span className="font-semibold">Estado:</span> {estado}
        </p>

        <h2 className="text-xl font-semibold text-gray-800 mb-2">Productos</h2>
        <ul className="divide-y divide-gray-200 mb-4">
          {order.productos.map((item: any, index: number) => (
            <li key={index} className="py-2 flex justify-between text-gray-700">
              <span>
                {item.producto} × {item.cantidad}
              </span>
              <span>€{Number(item.total).toFixed(2)}</span>
            </li>
          ))}
        </ul>

        <p className="text-lg font-bold text-gray-800 mt-4">
          Total: €{Number(order.total).toFixed(2)}
        </p>

        {estado !== "delivered" && (
          <button
            onClick={marcarEntregado}
            className="mt-6 w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg font-medium transition"
          >
            ✅ Marcar como recogido
          </button>
        )}
      </div>
    </div>
  );
}
