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
import { Pencil, Trash, Plus, Search } from "lucide-react";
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
  const [showAddModal, setShowAddModal] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: "",
    category: "",
    price: "",
    stock: "",
    image: "",
  });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");

  const API_URL = process.env.NEXT_PUBLIC_API_URL!;
  const [categories, setCategories] = useState<string[]>([]);

  useEffect(() => {
    fetch(`${API_URL}/product-categories`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.categories)) {
          setCategories(data.categories);
        }
      });
  }, []);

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

  const getAuthToken = (): string | null => Cookies.get("token") || null;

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
          setProducts((prev) => prev.filter((p) => p.id !== productToDelete.id));
          toast.success(`"${productToDelete.name}" eliminado exitosamente`);
        } else {
          toast.error("El producto se encuentra en un pedido y no puede ser eliminado.");
        }
        setProductToDelete(null);
      })
      .catch(() => {
        toast.error("Error de red al eliminar el producto");
        setProductToDelete(null);
      });
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const triggerImageInput = () => {
    document.getElementById("product-image-input")?.click();
  };

  const handleAddProduct = async () => {
    const token = getAuthToken();
    if (!token) {
      toast.error("No estás autenticado");
      return;
    }
    const { name, category, price, stock } = newProduct;
    if (!name || !category || !price || !stock) {
      toast.error("Todos los campos excepto imagen son obligatorios");
      return;
    }
    const formData = new FormData();
    formData.append("name", name);
    formData.append("category", category);
    formData.append("price", price);
    formData.append("stock", stock);
    if (imageFile) formData.append("image", imageFile);
    try {
      const res = await fetch(`${API_URL}/products/new`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
        body: formData,
      });
      const data = await res.json();
      if (data.response === "ok") {
        setProducts((prev) => [...prev, data.product]);
        toast.success("Producto agregado exitosamente");
        setShowAddModal(false);
        setNewProduct({ name: "", category: "", price: "", stock: "", image: "" });
        setImageFile(null);
        setImagePreview(null);
      } else {
        toast.error("Error al agregar producto");
      }
    } catch {
      toast.error("Error de red al agregar producto");
    }
  };

  const SkeletonRow = () => (
    <TableRow>
      <TableCell><div className="w-[100px] h-[100px] bg-gray-700 rounded-md animate-pulse" /></TableCell>
      <TableCell><div className="h-4 bg-gray-700 rounded w-20 animate-pulse" /></TableCell>
      <TableCell><div className="h-4 bg-gray-700 rounded w-16 animate-pulse" /></TableCell>
      <TableCell><div className="h-4 bg-gray-700 rounded w-24 animate-pulse" /></TableCell>
      <TableCell><div className="h-4 bg-gray-700 rounded w-16 animate-pulse" /></TableCell>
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
              <TableRow key={product.id} className="hover:bg-red-500/30 transition duration-300">
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Image
                      className="rounded-lg border"
                      src={
                        product.image && product.image !== "null" && product.image !== ""
                          ? `http://localhost:8000/storage/${product.image}`
                          : "/Imagenes/default-product.jpg"
                      }

                      width={80}
                      height={80}
                      alt={product.name}
                    />

                    <p className="font-medium text-white">{product.name}</p>
                  </div>
                </TableCell>
                <TableCell className="text-white capitalize">{product.category}</TableCell>
                <TableCell className="text-white font-semibold">${product.price}</TableCell>
                <TableCell>
                  {product.stock > 0 ? (
                    <span className="text-green-400 font-medium">En stock</span>
                  ) : (
                    <span className="text-red-400 font-medium">Agotado</span>
                  )}
                </TableCell>
                <TableCell className="text-white font-semibold">
                  <div className="flex items-center gap-2">
                    <button onClick={() => setProductToDelete(product)}><Trash /></button>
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

      {showAddModal && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 transition-all duration-300">
          <div className="bg-[#1a1a1a] border border-red-600 p-8 rounded-2xl shadow-2xl w-full max-w-lg animate-fadeIn space-y-6">
            <h2 className="text-3xl font-extrabold text-center text-white tracking-wide uppercase">
              Agregar Producto
            </h2>

            {/* Imagen con preview */}
            <div className="flex justify-center">
              <div onClick={triggerImageInput} className="cursor-pointer">
                <img
                  src={imagePreview || "/Imagenes/default-product.jpg"}
                  alt="Vista previa"
                  className="h-32 w-32 object-cover rounded-lg border-4 border-red-600 shadow-md hover:opacity-80 transition duration-300"
                />
              </div>
              <input
                id="product-image-input"
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
            </div>

            {/* Formulario */}
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Nombre del producto"
                value={newProduct.name}
                onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-black border border-red-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 transition"
              />
              <select
                value={newProduct.category}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, category: e.target.value })
                }
                className="w-full px-4 py-3 rounded-lg bg-black border border-red-600 text-white focus:outline-none focus:ring-2 focus:ring-red-500 transition"
              >
                <option value="">Selecciona una categoría</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>

              <input
                type="number"
                placeholder="Precio"
                value={newProduct.price}
                onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-black border border-red-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 transition"
              />
              <input
                type="number"
                placeholder="Stock"
                value={newProduct.stock}
                onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-black border border-red-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 transition"
              />
            </div>

            {/* Acciones */}
            <div className="flex justify-end gap-4 pt-2">
              <button
                className="px-5 py-2 bg-gray-200 text-black font-semibold rounded-lg hover:bg-gray-300 transition"
                onClick={() => setShowAddModal(false)}
              >
                Cancelar
              </button>
              <button
                className="px-5 py-2 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition shadow"
                onClick={handleAddProduct}
              >
                Guardar
              </button>
            </div>
          </div>
        </div>
      )}

      {productToDelete && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg w-full max-w-md shadow-lg">
            <h2 className="text-xl font-bold mb-4 text-black">¿Eliminar producto?</h2>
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
    </div>
  );
}
