"use client";

import {
  Home,
  Package,
  Users,
  Briefcase,
  LogOut,
  ClipboardList,
  CalendarDays,
} from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const router = useRouter();

  const handleLogout = () => {
    router.push("/");
  };

  return (
    <div className="w-64 bg-black text-white p-6 fixed top-0 left-0 h-full flex flex-col border-r border-red-600">
      {/* Logo */}
      <div className="mb-10">
        <Image src="/Imagenes/LogoVF.png" width={200} height={200} alt="Logo" />
      </div>

      {/* Navegación */}
      <nav className="flex flex-col gap-4">
        {/* Dashboard */}
        <button
          className={`flex items-center gap-3 p-3 rounded-lg transition-all duration-300 ${
            activeTab === "dashboard" ? "bg-red-500" : "hover:bg-red-600"
          }`}
          onClick={() => setActiveTab("dashboard")}
        >
          <Home size={22} className="text-white" />
          <span className="text-lg">Dashboard</span>
        </button>

        {/* Pedidos */}
        <button
          className={`flex items-center gap-3 p-3 rounded-lg transition-all duration-300 ${
            activeTab === "orders" ? "bg-red-500" : "hover:bg-red-600"
          }`}
          onClick={() => setActiveTab("orders")}
        >
          <ClipboardList size={22} className="text-white" />
          <span className="text-lg">Pedidos</span>
        </button>

        {/* Reservas */}
        <button
          className={`flex items-center gap-3 p-3 rounded-lg transition-all duration-300 ${
            activeTab === "bookings" ? "bg-red-500" : "hover:bg-red-600"
          }`}
          onClick={() => setActiveTab("bookings")}
        >
          <CalendarDays size={22} className="text-white" />
          <span className="text-lg">Reservas</span>
        </button>

        {/* Productos */}
        <button
          className={`flex items-center gap-3 p-3 rounded-lg transition-all duration-300 ${
            activeTab === "products" ? "bg-red-500" : "hover:bg-red-600"
          }`}
          onClick={() => setActiveTab("products")}
        >
          <Package size={22} className="text-white" />
          <span className="text-lg">Productos</span>
        </button>

        {/* Clientes */}
        <button
          className={`flex items-center gap-3 p-3 rounded-lg transition-all duration-300 ${
            activeTab === "clients" ? "bg-red-500" : "hover:bg-red-600"
          }`}
          onClick={() => setActiveTab("clients")}
        >
          <Users size={22} className="text-white" />
          <span className="text-lg">Clientes</span>
        </button>

        {/* Trabajadores */}
        <button
          className={`flex items-center gap-3 p-3 rounded-lg transition-all duration-300 ${
            activeTab === "workers" ? "bg-red-500" : "hover:bg-red-600"
          }`}
          onClick={() => setActiveTab("workers")}
        >
          <Briefcase size={22} className="text-white" />
          <span className="text-lg">Trabajadores</span>
        </button>
      </nav>

      {/* Botón de Salir */}
      <button
        onClick={handleLogout}
        className="mt-auto flex items-center gap-3 p-3 rounded-lg transition-all duration-300 hover:bg-red-600"
      >
        <LogOut size={22} className="text-white" />
        <span className="text-lg text-white">Salir</span>
      </button>
    </div>
  );
}
