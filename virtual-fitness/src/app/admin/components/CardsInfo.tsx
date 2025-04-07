import { FaBox, FaUsers, FaUserTie } from "react-icons/fa";
import { products } from "@/data/productos";
import { clients } from "@/data/clientes";
import { workers } from "@/data/trabajadores";

export default function CardsInfo() {
  return (
    <div className="grid grid-cols-3 gap-4 mb-6">
      {/* Tarjeta de Productos */}
      <div className="bg-red-600  text-white p-6 rounded-2xl shadow-xl flex items-center">
        <FaBox className="text-4xl mr-4" />
        <div>
          <h2 className="text-2xl font-semibold">Productos</h2>
          <p className="text-lg">Total: {products.length}</p>
        </div>
      </div>

      {/* Tarjeta de Trabajadores */}
      <div className="bg-red-600  text-white p-6 rounded-2xl shadow-xl flex items-center">
        <FaUserTie className="text-4xl mr-4" />
        <div>
          <h2 className="text-2xl font-semibold">Trabajadores</h2>
          <p className="text-lg">Total: {workers.length}</p>
        </div>
      </div>

      {/* Tarjeta de Clientes */}
      <div className="bg-red-600  text-white p-6 rounded-2xl shadow-xl flex items-center">
        <FaUsers className="text-4xl mr-4" />
        <div>
          <h2 className="text-2xl font-semibold">Clientes</h2>
          <p className="text-lg">Total: {clients.length}</p>
        </div>
      </div>
    </div>
  );
}
