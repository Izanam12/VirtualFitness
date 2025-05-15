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

interface Worker {
  id: number;
  name: string;
  surname: string;
  email: string;
  image: string;
  role: string;
}

export default function WorkersTable() {
  const [workers, setWorkers] = useState<Worker[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = Cookies.get("token");

    fetch("http://127.0.0.1:8000/api/users/role/coach", {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    })
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setWorkers(data);
        } else {
          setWorkers([]);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error al obtener trabajadores:", err);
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
        <div className="h-4 bg-gray-700 rounded w-20 animate-pulse" />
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
      <button className="mb-4 px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition">
        Añadir
      </button>
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead>Imagen</TableHead>
            <TableHead>Nombre</TableHead>
            <TableHead>Apellido</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Rol</TableHead>
            <TableHead>Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {loading ? (
            Array.from({ length: 5 }).map((_, index) => (
              <SkeletonRow key={index} />
            ))
          ) : workers.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6}>No hay trabajadores disponibles.</TableCell>
            </TableRow>
          ) : (
            workers.map((worker) => (
              <TableRow key={worker.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Image
                      className="rounded-full"
                      src={
                        worker.image && worker.image !== "null" && worker.image !== ""
                          ? worker.image
                          : "/Imagenes/default-user.jpg"
                      }
                      width={40}
                      height={40}
                      alt={`${worker.name} ${worker.surname}`}
                    />
                  </div>
                </TableCell>
                <TableCell>{worker.name}</TableCell>
                <TableCell>{worker.surname}</TableCell>
                <TableCell>{worker.email}</TableCell>
                <TableCell>{worker.role}</TableCell>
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
