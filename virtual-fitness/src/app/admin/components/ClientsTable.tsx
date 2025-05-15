import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { UserPen, Trash } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import Cookies from "js-cookie";

interface Client {
  id: number;
  name: string;
  surname: string;
  email: string;
  image: string;
}

export default function ClientsTable() {
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = Cookies.get("token");

    fetch("http://127.0.0.1:8000/api/users/role/client", {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    })
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setClients(data);
        } else {
          setClients([]);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error al obtener clientes:", err);
        setLoading(false);
      });
  }, []);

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
      <TableCell>
        <div className="flex gap-2">
          <div className="w-6 h-6 bg-gray-700 rounded-full animate-pulse" />
          <div className="w-6 h-6 bg-gray-700 rounded-full animate-pulse" />
        </div>
      </TableCell>
    </TableRow>
  );

  return (
    <div className="bg-black p-4 rounded-2xl shadow-lg">
      <Table className="w-full border border-red-600 rounded-xl overflow-hidden">
        <TableHeader className="bg-red-600 text-white">
          <TableRow>
            <TableHead className="text-left text-lg font-bold">Cliente</TableHead>
            <TableHead className="text-left text-lg font-bold">Nombre</TableHead>
            <TableHead className="text-left text-lg font-bold">Apellido</TableHead>
            <TableHead className="text-left text-lg font-bold">Email</TableHead>
            <TableHead className="text-left text-lg font-bold">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {loading ? (
            Array.from({ length: 5 }).map((_, i) => <SkeletonRow key={i} />)
          ) : clients.length === 0 ? (
            <TableRow>
              <TableCell colSpan={5} className="text-white text-center">
                No hay clientes disponibles.
              </TableCell>
            </TableRow>
          ) : (
            clients.map((client) => (
              <TableRow
                key={client.id}
                className="hover:bg-red-500/30 transition duration-300"
              >
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Image
                      className="rounded-full border"
                      src={
                        client.image && client.image !== "null" && client.image !== ""
                          ? client.image
                          : "/Imagenes/default.jpg"
                      }
                      width={80}
                      height={80}
                      alt={`${client.name} ${client.surname}`}
                    />
                    <p className="font-medium text-white">{client.name}</p>
                  </div>
                </TableCell>
                <TableCell className="text-white">{client.name}</TableCell>
                <TableCell className="text-white">{client.surname}</TableCell>
                <TableCell className="text-white">{client.email}</TableCell>
                <TableCell className="text-white font-semibold">
                  <div className="flex items-center gap-2">
                    <button>
                      <UserPen />
                    </button>
                    <button>
                      <Trash />
                    </button>
                  </div>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
