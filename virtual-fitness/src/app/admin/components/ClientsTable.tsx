"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import { toast } from "sonner";

interface Client {
  id: number;
  name: string;
  surname: string;
  email: string;
  image: string | null;
}

export default function ClientsTable() {
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);

  const API_URL = process.env.NEXT_PUBLIC_API_URL!;

  useEffect(() => {
    const fetchClients = async () => {
      setLoading(true);
      const token = Cookies.get("token");

      try {
        const res = await fetch(`${API_URL}/users/role/client?page=${page}`, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });

        const data = await res.json();
        console.log("Respuesta API:", data);

        const list = Array.isArray(data)
          ? data
          : Array.isArray(data.data)
          ? data.data
          : [];

        setClients(list);
        setPage(data.current_page || 1);
        setLastPage(data.last_page || 1);
      } catch (err) {
        console.error("Error al obtener clientes:", err);
        toast.error("Error al conectar con el servidor.");
        setClients([]);
      } finally {
        setLoading(false);
      }
    };

    fetchClients();
  }, [page]);

  const SkeletonRow = () => (
    <TableRow>
      <TableCell>
        <div className="flex items-center gap-3 animate-pulse">
          <div className="w-[80px] h-[80px] bg-gray-700 rounded-full" />
          <div className="h-4 bg-gray-700 rounded w-24" />
        </div>
      </TableCell>
      <TableCell>
        <div className="h-4 bg-gray-700 rounded w-24 animate-pulse" />
      </TableCell>
      <TableCell>
        <div className="h-4 bg-gray-700 rounded w-24 animate-pulse" />
      </TableCell>
      <TableCell>
        <div className="h-4 bg-gray-700 rounded w-32 animate-pulse" />
      </TableCell>
    </TableRow>
  );

  return (
    <div className="bg-black p-4 rounded-2xl shadow-lg">
      <Table className="w-full border border-red-600 rounded-xl overflow-hidden">
        <TableHeader className="bg-red-600 text-white">
          <TableRow>
            <TableHead>Cliente</TableHead>
            <TableHead>Nombre</TableHead>
            <TableHead>Apellido</TableHead>
            <TableHead>Email</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {loading ? (
            Array.from({ length: 5 }).map((_, i) => <SkeletonRow key={i} />)
          ) : clients.length === 0 ? (
            <TableRow>
              <TableCell colSpan={4} className="text-white text-center">
                No hay clientes disponibles.
              </TableCell>
            </TableRow>
          ) : (
            clients.map((client) => (
              <TableRow key={client.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Image
                      className="rounded-full border"
                      src={
                        typeof client.image === "string" &&
                        client.image !== "null" &&
                        client.image !== ""
                          ? client.image
                          : "/Imagenes/default.jpg"
                      }
                      width={80}
                      height={80}
                      alt={`${client.name} ${client.surname}`}
                    />
                  </div>
                </TableCell>
                <TableCell className="text-white">{client.name}</TableCell>
                <TableCell className="text-white">{client.surname}</TableCell>
                <TableCell className="text-white">{client.email}</TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>

      {/* Paginación */}
      <div className="mt-4 flex justify-center gap-4">
        <Button
          variant="outline"
          disabled={page <= 1}
          onClick={() => setPage((p) => Math.max(p - 1, 1))}
        >
          « Anterior
        </Button>
        <span className="text-white px-4 py-2">
          Página {page} de {lastPage}
        </span>
        <Button
          variant="outline"
          disabled={page >= lastPage}
          onClick={() => setPage((p) => Math.min(p + 1, lastPage))}
        >
          Siguiente »
        </Button>
      </div>
    </div>
  );
}
