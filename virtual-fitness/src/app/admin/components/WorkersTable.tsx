import { workers } from "@/data/trabajadores"; // Asegúrate de ajustar la ruta según la ubicación de tu archivo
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

export default function WorkersTable() {
  return (
    <div>
        <button>Añadir</button>
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead>Imagen</TableHead>
            <TableHead>Nombre</TableHead>
            <TableHead>Apellido</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Rol</TableHead>
            <TableHead>Acciones</TableHead> {/* Columna de acciones */}
          </TableRow>
        </TableHeader>
        <TableBody>
          {workers.map((worker) => (
            <TableRow key={worker.id}>
              <TableCell>
                <div className="flex items-center gap-3">
                  <Image
                    className="rounded-full"
                    src={worker.image}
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
                {/* Botones de acción */}
                <button>
                  <UserPen />
                </button>
                <button>
                  <Trash />
                </button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
