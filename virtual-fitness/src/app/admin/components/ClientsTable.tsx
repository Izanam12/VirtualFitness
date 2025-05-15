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
        <div className="w-10 h-10 bg-gray-700 rounded-full animate-pulse" />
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
    <div>
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead>Imagen</TableHead>
            <TableHead>Nombre</TableHead>
            <TableHead>Apellido</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {loading ? (
            Array.from({ length: 5 }).map((_, i) => <SkeletonRow key={i} />)
          ) : clients.length === 0 ? (
            <TableRow>
              <TableCell colSpan={5}>No hay clientes disponibles.</TableCell>
            </TableRow>
          ) : (
            clients.map((client) => (
              <TableRow key={client.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Image
                      className="rounded-full"
                      src={
                        client.image && client.image !== "null" && client.image !== ""
                          ? client.image
                          : "/Imagenes/default-user.jpg"
                      }
                      width={40}
                      height={40}
                      alt={`${client.name} ${client.surname}`}
                    />
                  </div>
                </TableCell>
                <TableCell>{client.name}</TableCell>
                <TableCell>{client.surname}</TableCell>
                <TableCell>{client.email}</TableCell>
                <TableCell>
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
