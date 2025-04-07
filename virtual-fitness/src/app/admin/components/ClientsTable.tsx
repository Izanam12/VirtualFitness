import { clients } from "@/data/clientes"; // Asegúrate de ajustar la ruta según la ubicación de tu archivo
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

export default function ClientsTable() {
  return (
    <div>
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead>Imagen</TableHead>
            <TableHead>Nombre</TableHead>
            <TableHead>Apellido</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Acciones</TableHead> {/* Columna de acciones */}
          </TableRow>
        </TableHeader>
        <TableBody>
          {clients.map((client) => (
            <TableRow key={client.id}>
              <TableCell>
                <div className="flex items-center gap-3">
                  <Image
                    className="rounded-full"
                    src={client.image}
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
