'use client';

import { useEffect, useState } from "react";
import Image from "next/image";
import { Search, ShoppingCart, User } from "lucide-react";
import Nav from "./Nav";
import Menu from "./Menu";
import Link from "next/link";
import Cookies from "js-cookie";

export default function Header() {
  const [hasToken, setHasToken] = useState(false);

  useEffect(() => {
    const token = Cookies.get("token");
    setHasToken(!!token);
  }, []);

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
        <div className="hidden lg:flex space-x-4">
          <Search className="w-6 h-6 cursor-pointer hover:text-red-500" />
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
