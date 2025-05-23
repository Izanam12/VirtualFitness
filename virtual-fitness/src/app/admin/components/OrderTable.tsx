"use client";

import { useRouter } from "next/navigation";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import { toast } from "sonner";

interface OrderItem {
  id: number;
  product_id: number;
  qty: number;
  price: number;
}

interface Order {
  id: number;
  user_id: number;
  total: number;
  status: string;
  created_at: string;
  items?: OrderItem[];
}

export default function OrderTable() {

  const router = useRouter();

  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  const API_URL = process.env.NEXT_PUBLIC_API_URL!;

  useEffect(() => {
    const token = Cookies.get("token");

    if (!token) {
      toast.error("No estás autenticado");
      return;
    }

    fetch(`${API_URL}/orders`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        setOrders(data);
        setLoading(false);
      })
      .catch(() => {
        toast.error("Error al cargar los pedidos");
        setLoading(false);
      });
  }, []);

  return (
    <div className="bg-black p-4 rounded-2xl shadow-lg relative">
      <h2 className="text-2xl font-bold text-white mb-4">Pedidos</h2>

      <Table className="w-full border border-red-600 rounded-xl overflow-hidden">
        <TableHeader className="bg-red-600 text-white">
          <TableRow>
            <TableHead className="text-left text-lg font-bold">ID</TableHead>
            <TableHead className="text-left text-lg font-bold">Cliente</TableHead>
            <TableHead className="text-left text-lg font-bold">Total</TableHead>
            <TableHead className="text-left text-lg font-bold">Estado</TableHead>
            <TableHead className="text-left text-lg font-bold">Fecha</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {loading ? (
            <TableRow>
              <TableCell colSpan={5} className="text-center text-white py-8">
                Cargando pedidos...
              </TableCell>
            </TableRow>
          ) : orders.length === 0 ? (
            <TableRow>
              <TableCell colSpan={5} className="text-center text-white py-8">
                No hay pedidos disponibles.
              </TableCell>
            </TableRow>
          ) : (
            orders.map((order) => (
              <TableRow
                key={order.id}
                onClick={() => router.push(`/admin/orders/${order.id}`)}
                className="cursor-pointer hover:bg-red-500/30 transition duration-300"
              >
                <TableCell className="text-white font-medium">#{order.id}</TableCell>
                <TableCell className="text-white">{order.user.name} {order.user.surname}</TableCell>
                <TableCell className="text-white font-semibold">
                  €{Number(order.total).toFixed(2)}
                </TableCell>
                <TableCell className="text-white capitalize">
                  {order.status}
                </TableCell>
                <TableCell className="text-white">
                  {new Date(order.created_at).toLocaleDateString()}
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
