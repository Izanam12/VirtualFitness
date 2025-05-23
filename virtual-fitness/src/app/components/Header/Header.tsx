'use client';

import { useEffect, useState } from "react";
import Image from "next/image";
import { ShoppingCart, User, ShieldCheck } from "lucide-react";
import Nav from "./Nav";
import Menu from "./Menu";
import Link from "next/link";
import Cookies from "js-cookie";

export default function Header() {
  const [hasToken, setHasToken] = useState(false);
  const [userRole, setUserRole] = useState<string | null>(null);

  useEffect(() => {
    const token = Cookies.get("token");
    const API_URL = process.env.NEXT_PUBLIC_API_URL!;
    if (token) {
      setHasToken(true);

      fetch(`${API_URL}/user`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      })
        .then((res) => {
          if (!res.ok) throw new Error("Failed to fetch user");
          return res.json();
        })
        .then((data) => {
          setUserRole(data.role); // Asegúrate de que el backend retorne el campo 'role'
        })
        .catch((err) => {
          console.error("Error fetching user:", err);
        });
    }
  }, []);

  const isAdminOrCoach = userRole === "admin" || userRole === "coach";

  return (
    <header className="fixed w-full bg-black text-white z-50">
      <div className="container mx-auto flex items-center justify-between py-6 px-6 md:px-10 lg:px-20">
        {/* Logo */}
        <div>
          <Link href={"/"}>
            <Image
              src="/Imagenes/LogoVF.png"
              width={200}
              height={200}
              alt="Logo"
            />
          </Link>
        </div>

        {/* Nav - Solo visible en pantallas grandes */}
        <div className="hidden lg:block">
          <Nav />
        </div>

        {/* Iconos - Solo visibles en pantallas grandes */}
        <div className="hidden lg:flex space-x-4 items-center">
          {isAdminOrCoach && (
            <Link href={"/admin"} title="Admin Dashboard">
              <ShieldCheck className="w-6 h-6 cursor-pointer hover:text-green-500" />
            </Link>
          )}
          <Link href={"/checkout"}>
            <ShoppingCart className="w-6 h-6 cursor-pointer hover:text-red-500" />
          </Link>
          <Link href={hasToken ? "/mi-perfil" : "/login"}>
            <User className="w-6 h-6 cursor-pointer hover:text-red-500" />
          </Link>
        </div>

        <Menu />
      </div>
    </header>
  );
}
