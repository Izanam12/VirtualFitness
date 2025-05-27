"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Cookies from "js-cookie";
import { toast } from "sonner";
import Image from "next/image";

interface OrderDetail {
  id: number;
  user: { id: number; name: string; email: string };
  total: number;
  status: string;
  created_at: string;
  items: {
    id: number;
    qty: number;
    price: number;
    product: {
      name: string;
      image: string | null;
    };
  }[];
}

export default function OrderDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [order, setOrder] = useState<OrderDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [statusOptions, setStatusOptions] = useState<string[]>([]);
  const [updatingStatus, setUpdatingStatus] = useState(false);

  const API_URL = process.env.NEXT_PUBLIC_API_URL!;
  const token = Cookies.get("token");

  // Obtener el pedido
  useEffect(() => {
    if (!token) {
      toast.error("No estás autenticado");
      router.push("/login");
      return;
    }

    fetch(`${API_URL}/admin/orders/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.order) setOrder(data.order);
        else toast.error(data.message || "No se pudo obtener el pedido");
        setLoading(false);
      })
      .catch(() => {
        toast.error("Error al cargar el pedido");
        setLoading(false);
      });
  }, [id]);

  // Obtener opciones de estado desde el backend
  useEffect(() => {
    fetch(`${API_URL}/order-status`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setStatusOptions(data.statuses || []))
      .catch(() => toast.error("Error al cargar los estados de pedido"));
  }, []);

  const handleStatusChange = (newStatus: string) => {
    if (!order) return;
    setUpdatingStatus(true);

    fetch(`${API_URL}/admin/orders/${order.id}/status`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status: newStatus }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          toast.success("Estado actualizado");
          setOrder({ ...order, status: newStatus });
        } else {
          toast.error(data.message || "Error al actualizar el estado");
        }
      })
      .catch(() => toast.error("Error en la petición"))
      .finally(() => setUpdatingStatus(false));
  };

  if (loading) {
    return <div className="text-center text-white py-10 text-lg">Cargando pedido...</div>;
  }

  if (!order) {
    return <div className="text-center text-white py-10 text-lg">Pedido no encontrado</div>;
  }

  return (
    <div className="max-w-5xl mx-auto px-4 pt-32 pb-10">
      {/* Botón volver */}
      <button
        onClick={() => router.back()}
        className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-gray-200 dark:bg-gray-800 text-gray-800 dark:text-gray-100 hover:bg-gray-300 dark:hover:bg-gray-700 rounded-full text-sm transition"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Volver atrás
      </button>

      <div className="bg-white dark:bg-gray-900 text-gray-900 dark:text-white shadow-xl rounded-2xl p-8">
        <h1 className="text-3xl font-bold mb-2">Pedido #{order.id}</h1>

        <div className="grid md:grid-cols-2 gap-4 mb-6 text-sm text-gray-700 dark:text-gray-300">
          <p>
            <span className="font-semibold">Cliente:</span> {order.user.name} ({order.user.email})
          </p>
          <div>
            <span className="font-semibold">Estado:</span>{" "}
            <select
              value={order.status}
              onChange={(e) => handleStatusChange(e.target.value)}
              disabled={updatingStatus}
              className="ml-2 bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-white px-2 py-1 rounded"
            >
              {statusOptions.map((status) => (
                <option key={status} value={status}>
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </option>
              ))}
            </select>
          </div>
          <p>
            <span className="font-semibold">Fecha:</span>{" "}
            {new Date(order.created_at).toLocaleString()}
          </p>
          <p>
            <span className="font-semibold">Total:</span> €
            {Number(order.total).toFixed(2)}
          </p>
        </div>

        <h2 className="text-2xl font-semibold mt-8 mb-4 border-b border-gray-700 pb-2">Productos</h2>

        <ul className="space-y-4">
          {order.items.map((item) => (
            <li
              key={item.id}
              className="flex items-center gap-4 p-4 bg-gray-100 dark:bg-gray-800 rounded-xl"
            >
              <Image
                src={
                  item.product?.image && item.product.image !== "null" && item.product.image !== ""
                    ? `http://localhost:8000/storage/${item.product.image}`
                    : "/Imagenes/default-product.jpg"
                }
                alt={item.product?.name || "Producto"}
                width={72}
                height={72}
                className="rounded-lg border object-cover w-18 h-18"
              />

              <div>
                <p className="text-lg font-medium">{item.product.name}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {item.qty} × €{Number(item.price).toFixed(2)}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
