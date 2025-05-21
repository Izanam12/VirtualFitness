"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Image from "next/image";
import { Pencil, Trash, Search, Plus } from "lucide-react";
import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import { toast } from "sonner";

interface Product {
  id: number;
  name: string;
  image: string | null;
  category: string;
  price: number;
  stock: number;
}

export default function ProductTable({ showAllProducts = true }: { showAllProducts?: boolean }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [productToDelete, setProductToDelete] = useState<Product | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);

  const API_URL = process.env.NEXT_PUBLIC_API_URL!;

  useEffect(() => {
    setLoading(true);
    const query = new URLSearchParams({
      page: currentPage.toString(),
      search: searchTerm
    }).toString();

    fetch(`${API_URL}/products?${query}`)
      .then((res) => res.json())
      .then((responseData) => {
        const productArray = responseData?.data?.data;
        if (Array.isArray(productArray)) {
          setProducts(productArray);
          setLastPage(responseData.meta.last_page || 1);
        } else {
          setProducts([]);
        }
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, [currentPage, searchTerm]);

  const getAuthToken = (): string | null => {
    return Cookies.get("token") || null;
  };

  const confirmDelete = () => {
    if (!productToDelete) return;

    const token = getAuthToken();
    if (!token) {
      toast.error("No estás autenticado");
      return;
    }

    fetch(`${API_URL}/products/delete/${productToDelete.id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.response === "ok") {
          setProducts((prev) =>
            prev.filter((product) => product.id !== productToDelete.id)
          );
          toast.success(`"${productToDelete.name}" eliminado exitosamente`);
        } else {
          toast.error(
            "No puedes eliminar este producto porque está incluido en pedidos existentes."
          );
        }
        setProductToDelete(null);
      })
      .catch(() => {
        toast.error("Error de red al eliminar el producto");
        setProductToDelete(null);
      });
  };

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

  const productsToDisplay = showAllProducts ? products : products.slice(0, 5);

  return (
    <div className="bg-black p-4 rounded-2xl shadow-lg relative">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-white">Productos</h2>
        <div className="flex gap-4 items-center">
          <div className="relative">
            <input
              type="text"
              placeholder="Buscar por nombre..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="pl-10 pr-4 py-2 rounded bg-gray-800 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-red-500"
            />
            <Search className="absolute left-2 top-2.5 h-5 w-5 text-gray-400" />
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded flex items-center gap-2"
          >
            <Plus className="h-4 w-4" /> Agregar
          </button>
        </div>
      </div>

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
            : productsToDisplay.map((product) => (
                <TableRow
                  key={product.id}
                  className="hover:bg-red-500/30 transition duration-300"
                >
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Image
                        src={
                          product.image &&
                          product.image !== "null" &&
                          product.image !== ""
                            ? product.image
                            : "/Imagenes/default-product.jpg"
                        }
                        width={80}
                        height={80}
                        alt={product.name}
                        className="rounded-lg border"
                      />
                      <p className="font-medium text-white">{product.name}</p>
                    </div>
                  </TableCell>
                  <TableCell className="text-white capitalize">
                    {product.category}
                  </TableCell>
                  <TableCell className="text-white font-semibold">
                    ${product.price}
                  </TableCell>
                  <TableCell>
                    {product.stock > 0 ? (
                      <span className="text-green-400 font-medium">In Stock</span>
                    ) : (
                      <span className="text-red-400 font-medium">Out of Stock</span>
                    )}
                  </TableCell>
                  <TableCell className="text-white font-semibold">
                    <div className="flex items-center gap-2">
                      <button onClick={() => setProductToDelete(product)}>
                        <Trash />
                      </button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
        </TableBody>
      </Table>

      {showAllProducts && !loading && (
        <div className="flex justify-center gap-4 mt-4">
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="px-4 py-2 bg-gray-800 text-white rounded disabled:opacity-50"
          >
            ← Anterior
          </button>
          <span className="text-white text-sm flex items-center">
            Página {currentPage} de {lastPage}
          </span>
          <button
            onClick={() => setCurrentPage((prev) => Math.min(prev + 1, lastPage))}
            disabled={currentPage === lastPage}
            className="px-4 py-2 bg-gray-800 text-white rounded disabled:opacity-50"
          >
            Siguiente →
          </button>
        </div>
      )}

      {productToDelete && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg w-full max-w-md shadow-lg">
            <h2 className="text-xl font-bold mb-4 text-black">
              ¿Eliminar producto?
            </h2>
            <p className="mb-6 text-gray-700">
              Estás a punto de eliminar <strong>{productToDelete.name}</strong>.
              ¿Deseas continuar?
            </p>
            <div className="flex justify-end gap-4">
              <button
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 text-black"
                onClick={() => setProductToDelete(null)}
              >
                Cancelar
              </button>
              <button
                className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
                onClick={confirmDelete}
              >
                Eliminar
              </button>
            </div>
          </div>
        </div>
      )}

      {showAddModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg w-full max-w-md shadow-lg">
            <h2 className="text-xl font-bold mb-4 text-black">Agregar Producto</h2>
            <p className="text-gray-600">(Formulario de producto aquí)</p>
            <div className="flex justify-end mt-4">
              <button
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 text-black"
                onClick={() => setShowAddModal(false)}
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
