import Image from "next/image";
import { workers } from "@/data/trabajadores";
import { clients } from "@/data/clientes";

export default function WorkersClientsCards() {
  return (
    <div className="h-full flex flex-col gap-6 bg-black p-4 rounded-2xl shadow-lg">
      {/* Lista de Trabajadores */}
      <div className="bg-red-600 p-4 rounded-2xl shadow-xl">
        <h2 className="text-xl font-bold text-white flex items-center gap-2 border-b border-red-400 pb-2">
          Trabajadores
        </h2>
        <ul className="mt-3 space-y-3">
          {workers.slice(0, 5).map((worker) => (
            <li
              key={worker.id}
              className="flex items-center gap-3 p-2 bg-red-500 rounded-lg transition-all duration-300 hover:bg-red-400"
            >
              <Image
                className="rounded-full border-2 border-white"
                src={worker.image}
                width={45}
                height={45}
                alt={worker.name}
              />
              <p className="text-lg font-medium text-white">{worker.name} {worker.surname}</p>
            </li>
          ))}
        </ul>
      </div>

      {/* Lista de Clientes */}
      <div className="bg-red-600 p-4 rounded-2xl shadow-xl">
        <h2 className="text-xl font-bold text-white flex items-center gap-2 border-b border-red-400 pb-2">
          Clientes
        </h2>
        <ul className="mt-3 space-y-3">
          {clients.slice(0, 5).map((client) => (
            <li
              key={client.id}
              className="flex items-center gap-3 p-2 bg-red-500 rounded-lg transition-all duration-300 hover:bg-red-400"
            >
              <Image
                className="rounded-full border-2 border-white"
                src={client.image}
                width={45}
                height={45}
                alt={client.name}
              />
              <p className="text-lg font-medium text-white">{client.name} {client.surname}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
