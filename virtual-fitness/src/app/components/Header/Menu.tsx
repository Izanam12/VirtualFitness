"use client";

import { Search, ShoppingCart, User, AlignJustify, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Cookies from "js-cookie";


const navLinks = [
  { name: "Inicio", href: "/" },
  { name: "Productos", href: "/productos" },
  { name: "Sobre Nosotros", href: "/sobre-nosotros" },
  { name: "Reservar Cita", href: "/reserva" },
];

export default function Menu() {
  const [hasToken, setHasToken] = useState(false);
  
    useEffect(() => {
      const token = Cookies.get("token");
      setHasToken(!!token);
    }, []);
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);
  const currentPath = usePathname();

  return (
    <div className="lg:hidden">
      {/* Botón de menú hamburguesa */}
      <button onClick={toggleMenu} className="cursor-pointer p-2">
        <AlignJustify className="w-8 h-8 text-white" />
      </button>

      {/* Overlay para cerrar el menú al hacer clic fuera */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black opacity-50 z-40"
          onClick={toggleMenu}
        ></div>
      )}

      {/* Menú lateral */}
      <div
        className={`fixed top-0 right-0 h-full w-64 bg-red-500 shadow-lg transform transition-transform duration-300 ease-in-out z-50 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Contenedor de la "X" y los iconos */}
        <div className="flex items-center justify-between p-4">
          {/* Botón de cerrar alineado a la izquierda*/}
          <X
            className="cursor-pointer w-8 h-8 text-white"
            onClick={toggleMenu}
          />

          {/* Iconos alineados a la derecha */}
          <div className="flex space-x-4">
            <Search className="w-6 h-6 text-white cursor-pointer hover:text-black" />
            <Link href={"/checkout"}>
              <ShoppingCart className="w-6 h-6 text-white cursor-pointer hover:text-black" />
            </Link>
            <Link href={hasToken ? "/mi-perfil" : "/login"}>
            <User className="w-6 h-6 cursor-pointer hover:text-red-500" />
          </Link>
          </div>
        </div>

        {/* Lista de enlaces */}
        <ul className="text-white flex flex-col items-center justify-center space-y-6 px-4 py-3">
          {navLinks.map((link) => {
            const isActive =
              link.href === "/"
                ? currentPath === link.href
                : currentPath.startsWith(link.href);
            return (
              <li key={link.name}>
                <Link
                  href={link.href}
                  className={`text-lg ${
                    isActive
                      ? "text-white font-bold border-b-2 border-white"
                      : "hover:text-white transition-colors duration-300"
                  }`}
                  onClick={toggleMenu}
                >
                  {link.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
