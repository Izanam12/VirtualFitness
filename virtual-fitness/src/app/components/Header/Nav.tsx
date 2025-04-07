"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navLinks = [
  { name: "Inicio", href: "/" },
  { name: "Productos", href: "/productos" },
  { name: "Sobre Nosotros", href: "/sobre-nosotros" },
  { name: "Reservar Cita", href: "/reserva" },
];

export default function Nav() {
  const currentPath = usePathname();

  return (
    <nav className="flex space-x-6 font-medium">
      {navLinks.map((link) => {
        const isActive =
          link.href === "/" ? currentPath === link.href : currentPath.startsWith(link.href);

        return (
          <Link
            key={link.name}
            href={link.href}
            className={`${
              isActive
                ? "text-red-500 font-bold border-b-2 border-red-600"
                : "hover:text-red-500 transition-colors duration-300"
            }`}
          >
            {link.name}
          </Link>
        );
      })}
    </nav>
  );
}
