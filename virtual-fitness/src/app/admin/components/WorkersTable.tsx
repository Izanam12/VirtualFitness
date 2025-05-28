"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { UserPen, Trash, Plus } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Cookies from "js-cookie";
import { toast } from "sonner";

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
  const [workerToDelete, setWorkerToDelete] = useState<Worker | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);

  const [newWorker, setNewWorker] = useState({
    name: "",
    surname: "",
    email: "",
    password: "",
    role: "coach",
    description: "",
    fee: "",
    experience: "",
  });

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
        setWorkers(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error al obtener trabajadores:", err);
        setLoading(false);
      });
  }, []);

  const handleEdit = (id: number) => {
    console.log(`Edit worker with id: ${id}`);
  };

  const confirmDelete = () => {
    if (!workerToDelete) return;

    const token = Cookies.get("token");
    if (!token) {
      toast.error("No estás autenticado");
      return;
    }

    fetch(`${API_URL}/users/delete/${workerToDelete.id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.response === "ok") {
          setWorkers((prev) =>
            prev.filter((worker) => worker.id !== workerToDelete.id)
          );
          toast.success("Trabajador eliminado exitosamente");
        } else {
          toast.error("Error al eliminar el trabajador");
        }
        setWorkerToDelete(null);
      })
      .catch((err) => {
        console.error("Error al eliminar:", err);
        toast.error("Error de red al eliminar el trabajador");
        setWorkerToDelete(null);
      });
  };

  const handleAddWorker = async () => {
    const token = Cookies.get("token");
    if (!token) {
      toast.error("No estás autenticado");
      return;
    }

    try {
      const formData = new FormData();
      Object.entries(newWorker).forEach(([key, value]) => {
        formData.append(key, value);
      });
      if (imageFile) {
        formData.append("image", imageFile);
      }

      const response = await fetch(`${API_URL}/users/new`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        if (data.errors) {
          Object.values(data.errors).forEach((fieldErrors) => {
            if (Array.isArray(fieldErrors)) {
              fieldErrors.forEach((msg) => toast.error(msg));
            }
          });
        } else {
          toast.error("Error desconocido al crear el coach");
        }
        return;
      }

      setWorkers((prev) => [...prev, data.user]);
      toast.success("Coach añadido exitosamente");
      setShowAddModal(false);
      setNewWorker({
        name: "",
        surname: "",
        email: "",
        password: "",
        role: "coach",
        description: "",
        fee: "",
        experience: "",
      });
      setImageFile(null);
      setImagePreview(null);
    } catch (err) {
      toast.error("Error de red al crear el coach");
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    const reader = new FileReader();
    reader.onload = () => setImagePreview(reader.result as string);
    reader.readAsDataURL(file);
  };

  return (
    <div className="bg-black p-4 rounded-2xl shadow-lg relative">
      <div className="flex justify-end mb-4">
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded flex items-center gap-2"
        >
          <Plus className="h-4 w-4" /> Agregar
        </button>
      </div>

      {/* Modal para añadir coach */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 transition-all duration-300">
          <div className="bg-[#1a1a1a] border border-red-600 p-8 rounded-2xl shadow-2xl w-full max-w-lg animate-fadeIn space-y-6">
            <h2 className="text-3xl font-extrabold text-center text-white uppercase">
              Añadir Coach
            </h2>

            {/* Vista previa de la imagen */}
            <div className="flex justify-center">
              <div
                className="w-24 h-24 rounded-full overflow-hidden border-4 border-red-600 cursor-pointer"
                onClick={() => imageInputRef.current?.click()}
              >
                <Image
                  src={imagePreview || "/Imagenes/default-coach.avif"}
                  alt="Vista previa"
                  width={96}
                  height={96}
                  className="object-cover w-full h-full"
                />
              </div>
              <input
                type="file"
                accept="image/*"
                ref={imageInputRef}
                onChange={handleImageChange}
                className="hidden"
              />
            </div>

            {/* Inputs del formulario */}
            <div className="space-y-4">
              {[
                { name: "name", placeholder: "Nombre" },
                { name: "surname", placeholder: "Apellido" },
                { name: "email", placeholder: "Email", type: "email" },
                {
                  name: "password",
                  placeholder: "Contraseña",
                  type: "password",
                },
                { name: "description", placeholder: "Descripción" },
                { name: "fee", placeholder: "Tarifa", type: "number" },
                { name: "experience", placeholder: "Experiencia" },
              ].map(({ name, placeholder, type = "text" }) => (
                <input
                  key={name}
                  type={type}
                  placeholder={placeholder}
                  value={(newWorker as any)[name]}
                  onChange={(e) =>
                    setNewWorker({ ...newWorker, [name]: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-lg bg-black border border-red-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500"
                />
              ))}
            </div>

            <div className="flex justify-end gap-4 pt-2">
              <button
                className="px-5 py-2 bg-gray-200 text-black font-semibold rounded-lg hover:bg-gray-300 transition"
                onClick={() => setShowAddModal(false)}
              >
                Cancelar
              </button>
              <button
                className="px-5 py-2 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition shadow"
                onClick={handleAddWorker}
              >
                Guardar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Tabla de trabajadores */}
      <Table className="w-full border border-red-600 rounded-xl overflow-hidden">
        <TableHeader className="bg-red-600 text-white">
          <TableRow>
            <TableHead className="text-left text-lg font-bold">
              Trabajador
            </TableHead>
            <TableHead className="text-left text-lg font-bold">
              Nombre
            </TableHead>
            <TableHead className="text-left text-lg font-bold">
              Apellido
            </TableHead>
            <TableHead className="text-left text-lg font-bold">Email</TableHead>
            <TableHead className="text-left text-lg font-bold">Rol</TableHead>
            <TableHead className="text-left text-lg font-bold">
              Acciones
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {loading
            ? Array.from({ length: 5 }).map((_, i) => (
                <TableRow key={i}>
                  <TableCell>
                    <div className="w-[80px] h-[80px] bg-gray-700 rounded-full animate-pulse" />
                  </TableCell>
                  <TableCell colSpan={5}>
                    <div className="h-4 bg-gray-700 rounded w-24 animate-pulse" />
                  </TableCell>
                </TableRow>
              ))
            : workers.map((worker) => (
                <TableRow
                  key={worker.id}
                  className="hover:bg-red-500/30 transition"
                >
                  <TableCell>
                    <Image
                      src={
                        worker.image && worker.image !== "null"
                          ? worker.image
                          : "/Imagenes/default-coach.avif"
                      }
                      width={80}
                      height={80}
                      alt={`${worker.name} ${worker.surname}`}
                      className="rounded-full border"
                    />
                  </TableCell>
                  <TableCell className="text-white">{worker.name}</TableCell>
                  <TableCell className="text-white">{worker.surname}</TableCell>
                  <TableCell className="text-white">{worker.email}</TableCell>
                  <TableCell className="text-white capitalize">
                    {worker.role}
                  </TableCell>
                  <TableCell className="text-white">
                    <div className="flex gap-2">
                      <button onClick={() => handleEdit(worker.id)}>
                        <UserPen />
                      </button>
                      <button onClick={() => setWorkerToDelete(worker)}>
                        <Trash />
                      </button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
        </TableBody>
      </Table>

      {/* Modal Confirmación de Eliminación */}
      {workerToDelete && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg w-full max-w-md shadow-lg">
            <h2 className="text-xl font-bold mb-4 text-black">
              ¿Eliminar trabajador?
            </h2>
            <p className="mb-6 text-gray-700">
              Estás a punto de eliminar a{" "}
              <strong>
                {workerToDelete.name} {workerToDelete.surname}
              </strong>
              . ¿Deseas continuar?
            </p>
            <div className="flex justify-end gap-4">
              <button
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 text-black"
                onClick={() => setWorkerToDelete(null)}
              >
                Cancelar
              </button>
              <button
                className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
                onClick={confirmDelete}
              >
                Eliminar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
