"use client";

import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import { toast } from "sonner";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface Booking {
  id: number;
  start_time: string;
  status: string;
  notes: string | null;
  coach: {
    id: number;
    user: {
      name: string;
    };
  } | null;
  user: {
    name: string;
  } | null;
}

export default function BookingsTable() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [loading, setLoading] = useState(true);
  const [noteInput, setNoteInput] = useState("");
  const [statusInput, setStatusInput] = useState("pendiente");
  const [coaches, setCoaches] = useState<{ id: number; name: string }[]>([]);
  const [selectedCoachId, setSelectedCoachId] = useState<number | null>(null);

  const API_URL = process.env.NEXT_PUBLIC_API_URL!;
  const token = Cookies.get("token");

  useEffect(() => {
    if (!token) return toast.error("No autorizado");

    const fetchBookings = async () => {
      try {
        const res = await fetch(`${API_URL}/bookings`, {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        });

        if (!res.ok) throw new Error("Error al obtener reservas");
        const data = await res.json();
        setBookings(data);
      } catch (err: any) {
        toast.error(err.message);
      } finally {
        setLoading(false);
      }
    };

    const fetchCoaches = async () => {
      try {
        const res = await fetch(`${API_URL}/users/role/coach`, {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        });
        if (!res.ok) throw new Error("Error al obtener entrenadores");

        const data = await res.json();
        const simplified = data.map((u: any) => ({
          id: u.id,
          name: u.name,
        }));

        setCoaches(simplified);
      } catch (err: any) {
        toast.error(err.message);
      }
    };

    fetchBookings();
    fetchCoaches();
  }, []);

  const fetchBookingDetails = async (id: number) => {
    if (!token) return toast.error("No autorizado");

    try {
      const res = await fetch(`${API_URL}/bookings/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      });

      if (!res.ok) throw new Error("Error al obtener detalles");

      const data = await res.json();
      setSelectedBooking(data);
      setNoteInput(data.notes || "");
      setStatusInput(data.status.toLowerCase());
      setSelectedCoachId(data.coach?.id || null);
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  const handleSaveChanges = async () => {
    if (!selectedBooking || !token) return toast.error("No autorizado");

    try {
      await fetch(`${API_URL}/bookings/${selectedBooking.id}/addNote`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ note: noteInput }),
      });

      await fetch(`${API_URL}/bookings/${selectedBooking.id}/status`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: statusInput }),
      });
      console.log("Coach original:", selectedBooking.coach?.id);
      console.log("Coach seleccionado:", selectedCoachId);

      if (
        selectedCoachId &&
        selectedCoachId !== selectedBooking.coach?.id &&
        statusInput === "pendiente"
      ) {
        const res = await fetch(`${API_URL}/delegate/${selectedBooking.id}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          redirect: "manual", // <--- esto ayuda a depurar
          body: JSON.stringify({ new_coach_id: selectedCoachId }),
        });

        const data = await res.json();
        if (!res.ok) {
          console.error("Delegate error:", data);
          throw new Error(data?.error || "Error al delegar reserva");
        }
      }

      toast.success("Reserva actualizada correctamente.");
      setSelectedBooking(null);
    } catch (err: any) {
      toast.error("Error al guardar cambios.");
    }
  };

  return (
    <div className="bg-black p-4 rounded-2xl shadow-lg overflow-x-auto">
      <h2 className="text-2xl font-bold text-white mb-4">Reservas</h2>

      <Table className="min-w-[600px] border border-red-600 rounded-xl">
        <TableHeader className="bg-red-600 text-white">
          <TableRow>
            <TableHead className="text-left text-lg font-bold">Fecha</TableHead>
            <TableHead className="text-left text-lg font-bold">Hora</TableHead>
            <TableHead className="text-left text-lg font-bold">Coach</TableHead>
            <TableHead className="text-left text-lg font-bold">
              Usuario
            </TableHead>
            <TableHead className="text-left text-lg font-bold">Notas</TableHead>
            <TableHead className="text-left text-lg font-bold">
              Estado
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {loading ? (
            <TableRow>
              <TableCell colSpan={6} className="text-center py-6 text-white">
                Cargando reservas...
              </TableCell>
            </TableRow>
          ) : bookings.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} className="text-center py-6 text-gray-400">
                No hay reservas.
              </TableCell>
            </TableRow>
          ) : (
            bookings.map((booking) => (
              <TableRow
                key={booking.id}
                className="hover:bg-red-500/30 transition cursor-pointer"
                onClick={() => fetchBookingDetails(booking.id)}
              >
                <TableCell className="text-white">
                  {new Date(booking.start_time).toLocaleDateString()}
                </TableCell>
                <TableCell className="text-white">
                  {new Date(booking.start_time).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </TableCell>
                <TableCell className="text-white">
                  {booking.coach?.user?.name || "No asignado"}
                </TableCell>
                <TableCell className="text-white">
                  {booking.user?.name || "Desconocido"}
                </TableCell>
                <TableCell className="text-white italic">
                  {booking.notes || "Sin notas"}
                </TableCell>
                <TableCell className="text-white">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold uppercase
                      ${
                        booking.status.toLowerCase() === "completada"
                          ? "bg-green-600 text-green-100"
                          : booking.status.toLowerCase() === "cancelada"
                          ? "bg-gray-600 text-gray-300"
                          : "bg-red-600 text-red-100"
                      }
                    `}
                  >
                    {booking.status}
                  </span>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>

      {selectedBooking && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
          <div className="bg-white text-black p-6 rounded-xl max-w-md w-full space-y-4 shadow-xl">
            <h3 className="text-xl font-bold">Detalles de la Reserva</h3>
            <p>
              <strong>Fecha:</strong>{" "}
              {new Date(selectedBooking.start_time).toLocaleDateString()}
            </p>
            <p>
              <strong>Hora:</strong>{" "}
              {new Date(selectedBooking.start_time).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </p>
            <p>
              <strong>Usuario:</strong>{" "}
              {selectedBooking.user?.name || "Desconocido"}
            </p>

            <div>
              <label className="font-semibold text-sm">Entrenador:</label>
              <select
                className="w-full border border-gray-400 rounded p-2 mt-1"
                value={selectedCoachId ?? ""}
                onChange={(e) => setSelectedCoachId(Number(e.target.value))}
              >
                <option value="">Seleccionar entrenador</option>
                {coaches.map((coach) => (
                  <option key={coach.id} value={coach.id}>
                    {coach.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="font-semibold text-sm">Notas:</label>
              <textarea
                className="w-full border border-gray-400 rounded p-2 mt-1"
                value={noteInput}
                onChange={(e) => setNoteInput(e.target.value)}
              />
            </div>

            <div>
              <label className="font-semibold text-sm">Estado:</label>
              <select
                className="w-full border border-gray-400 rounded p-2 mt-1"
                value={statusInput}
                onChange={(e) => setStatusInput(e.target.value)}
              >
                <option value="pendiente">Pendiente</option>
                <option value="completada">Completada</option>
                <option value="cancelada">Cancelada</option>
              </select>
            </div>

            <div className="flex justify-between pt-4 gap-2">
              <button
                onClick={() => setSelectedBooking(null)}
                className="w-full bg-gray-200 hover:bg-gray-300 text-black font-semibold py-2 px-4 rounded"
              >
                Cancelar
              </button>
              <button
                onClick={handleSaveChanges}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
              >
                Guardar Cambios
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
