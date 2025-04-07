import Image from "next/image";
import { Search, ShoppingCart, User } from "lucide-react";
import Nav from "./Nav";
import Menu from "./Menu";
import Link from "next/link";

export default function Header() {
  return (
    <header className="fixed w-full bg-black text-white z-50">
      <div className="container mx-auto flex items-center justify-between py-6 px-6 md:px-10 lg:px-20">
        {/* Logo */}
        <div className="">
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
          <Link href={"/login"}>
            <User className="w-6 h-6 cursor-pointer hover:text-red-500" />
          </Link>
        </div>

        <Menu />
      </div>
    </header>
  );
}
