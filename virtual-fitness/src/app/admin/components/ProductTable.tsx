import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Image from "next/image";
import { Pencil, Trash } from "lucide-react";
import { useEffect, useState } from "react";

interface Product {
  id: number;
  name: string;
  image: string;
  category: string;
  price: number;
  stock: number;
}

export default function ProductTable({ showAllProducts }: { showAllProducts: boolean }) {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/products") // Cambia esta URL si tu endpoint es diferente
      .then((res) => res.json())
      .then((data: Product[]) => {
        setProducts(data);
      })
      .catch((err) => console.error("Error al obtener productos:", err));
  }, []);

  const productsToShow = showAllProducts ? products : products.slice(0, 5);

  return (
    <div className="bg-black p-4 rounded-2xl shadow-lg">
      <Table className="w-full border border-red-600 rounded-xl overflow-hidden">
        <TableHeader className="bg-red-600 text-white">
          <TableRow>
            <TableHead className="text-left text-lg font-bold">Producto</TableHead>
            <TableHead className="text-left text-lg font-bold">Categoría</TableHead>
            <TableHead className="text-left text-lg font-bold">Precio</TableHead>
            <TableHead className="text-left text-lg font-bold">Stock</TableHead>
            <TableHead className="text-left text-lg font-bold">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {productsToShow.map((product) => (
            <TableRow key={product.id} className="hover:bg-red-500/30 transition duration-300">
              <TableCell>
                <div className="flex items-center gap-3">
                  <Image
                    className="rounded-md border-2 border-white"
                    src={product.image}
                    width={100}
                    height={100}
                    alt={product.name}
                  />
                  <div>
                    <p className="font-medium text-white">{product.name}</p>
                  </div>
                </div>
              </TableCell>
              <TableCell className="text-white">{product.category}</TableCell>
              <TableCell className="text-white font-semibold">${product.price}</TableCell>
              <TableCell>
                {product.stock > 0 ? (
                  <span className="text-green-400 font-medium">In Stock</span>
                ) : (
                  <span className="text-red-400 font-medium">Out of Stock</span>
                )}
              </TableCell>
              <TableCell className="text-white font-semibold flex gap-2">
                <button>
                  <Pencil />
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
