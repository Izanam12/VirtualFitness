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
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/products")
      .then((res) => res.json())
      .then((data: Product[]) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error al obtener productos:", err);
        setLoading(false);
      });
  }, []);

  const productsToShow = showAllProducts ? products : products.slice(0, 5);

  const SkeletonRow = () => (
    <TableRow>
      <TableCell>
        <div className="flex items-center gap-3 animate-pulse">
          <div className="w-[100px] h-[100px] bg-gray-700 rounded-md" />
          <div className="h-4 bg-gray-700 rounded w-24" />
        </div>
      </TableCell>
      <TableCell>
        <div className="h-4 bg-gray-700 rounded w-20 animate-pulse" />
      </TableCell>
      <TableCell>
        <div className="h-4 bg-gray-700 rounded w-16 animate-pulse" />
      </TableCell>
      <TableCell>
        <div className="h-4 bg-gray-700 rounded w-24 animate-pulse" />
      </TableCell>
      <TableCell>
        <div className="h-4 bg-gray-700 rounded w-16 animate-pulse" />
      </TableCell>
    </TableRow>
  );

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
          {loading
            ? Array.from({ length: 5 }).map((_, i) => <SkeletonRow key={i} />)
            : productsToShow.map((product) => (
                <TableRow
                  key={product.id}
                  className="hover:bg-red-500/30 transition duration-300"
                >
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
