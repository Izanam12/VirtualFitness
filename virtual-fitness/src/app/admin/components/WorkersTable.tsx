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

  const API_URL = process.env.NEXT_PUBLIC_API_URL!;

  useEffect(() => {
    const token = Cookies.get("token");

    fetch(`${API_URL}/users/role/coach`, {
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

  const handleEdit = (id: number) => {
    console.log(`Edit worker with id: ${id}`);
  };

  const handleDelete = (id: number) => {
    const token = Cookies.get("token");
    if (!token) {
      alert("No estás autenticado");
      return;
    }

    const confirmDelete = window.confirm("¿Estás seguro de que deseas eliminar este trabajador?");
    if (confirmDelete) {
      fetch(`${API_URL}/users/delete/${id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      })
        .then((res) => res.json())
        .then((data) => {
          if (data.response === "ok") {
            setWorkers((prev) => prev.filter((worker) => worker.id !== id));
            alert("Trabajador eliminado exitosamente");
          } else {
            alert("Error al eliminar el trabajador");
          }
        })
        .catch((err) => console.error("Error al eliminar:", err));
    }
  };

  return (
    <div className="bg-black p-4 rounded-2xl shadow-lg">
      <Table className="w-full border border-red-600 rounded-xl overflow-hidden">
        <TableHeader className="bg-red-600 text-white">
          <TableRow>
            <TableHead className="text-left text-lg font-bold">Trabajador</TableHead>
            <TableHead className="text-left text-lg font-bold">Nombre</TableHead>
            <TableHead className="text-left text-lg font-bold">Apellido</TableHead>
            <TableHead className="text-left text-lg font-bold">Email</TableHead>
            <TableHead className="text-left text-lg font-bold">Rol</TableHead>
            <TableHead className="text-left text-lg font-bold">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {loading
            ? Array.from({ length: 5 }).map((_, i) => <SkeletonRow key={i} />)
            : workers.map((worker) => (
                <TableRow
                  key={worker.id}
                  className="hover:bg-red-500/30 transition duration-300"
                >
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Image
                        src={
                          worker.image && worker.image !== "null" && worker.image !== ""
                            ? worker.image
                            : "/Imagenes/default.jpg"
                        }
                        width={80}
                        height={80}
                        alt={`${worker.name} ${worker.surname}`}
                        className="rounded-full border"
                      />
                    </div>
                  </TableCell>
                  <TableCell className="text-white">{worker.name}</TableCell>
                  <TableCell className="text-white">{worker.surname}</TableCell>
                  <TableCell className="text-white">{worker.email}</TableCell>
                  <TableCell className="text-white capitalize">{worker.role}</TableCell>
                  <TableCell className="text-white font-semibold">
                    <div className="flex items-center gap-2">
                      <button onClick={() => handleEdit(worker.id)}>
                        <UserPen />
                      </button>
                      <button onClick={() => handleDelete(worker.id)}>
                        <Trash />
                      </button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
        </TableBody>
      </Table>
    </div>
  );
}
