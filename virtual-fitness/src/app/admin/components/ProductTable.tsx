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
import { Pencil, Trash } from "lucide-react";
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

export default function ProductTable({
  showAllProducts,
}: {
  showAllProducts: boolean;
}) {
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

  const API_URL = process.env.NEXT_PUBLIC_API_URL!;

  useEffect(() => {
    fetch(`${API_URL}/products`)
      .then((res) => res.json())
      .then((responseData) => {
        const productArray = responseData?.data?.data;
        if (Array.isArray(productArray)) {
          setProducts(productArray);
        } else {
          setProducts([]);
        }
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, []);

  const getAuthToken = (): string | null => {
    return Cookies.get("token") || null;
  };

  const handleEdit = (productId: number) => {
    const token = getAuthToken();
    if (!token) {
      toast.error("No estás autenticado");
      return;
    }
    console.log(`Edit product with id: ${productId}`);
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
          toast.error("Error al eliminar el producto");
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
        setProducts((prev) => [...prev, data.data]);
        toast.success("Producto agregado exitosamente");
        setShowAddModal(false);
        setNewProduct({
          name: "",
          category: "",
          price: "",
          stock: "",
          image: "",
        });
        setImageFile(null);
        setImagePreview(null);
      } else {
        toast.error("Error al agregar producto");
      }
    } catch {
      toast.error("Error de red al agregar producto");
    }
  };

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
    <div className="bg-black p-4 rounded-2xl shadow-lg relative">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-white">Productos</h2>
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
        >
          + Agregar producto
        </button>
      </div>

      <Table className="w-full border border-red-600 rounded-xl overflow-hidden">
        <TableHeader className="bg-red-600 text-white">
          <TableRow>
            <TableHead className="text-left text-lg font-bold">
              Producto
            </TableHead>
            <TableHead className="text-left text-lg font-bold">
              Categoría
            </TableHead>
            <TableHead className="text-left text-lg font-bold">
              Precio
            </TableHead>
            <TableHead className="text-left text-lg font-bold">Stock</TableHead>
            <TableHead className="text-left text-lg font-bold">
              Acciones
            </TableHead>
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
                      <span className="text-green-400 font-medium">
                        In Stock
                      </span>
                    ) : (
                      <span className="text-red-400 font-medium">
                        Out of Stock
                      </span>
                    )}
                  </TableCell>
                  <TableCell className="text-white font-semibold">
                    <div className="flex items-center gap-2">
                      <button onClick={() => handleEdit(product.id)}>
                        <Pencil />
                      </button>
                      <button onClick={() => setProductToDelete(product)}>
                        <Trash />
                      </button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
        </TableBody>
      </Table>

      {/* Modal eliminar producto */}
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

      {/* Modal agregar producto */}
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
                onChange={(e) =>
                  setNewProduct({ ...newProduct, name: e.target.value })
                }
                className="w-full px-4 py-3 rounded-lg bg-black border border-red-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 transition"
              />
              <input
                type="text"
                placeholder="Categoría"
                value={newProduct.category}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, category: e.target.value })
                }
                className="w-full px-4 py-3 rounded-lg bg-black border border-red-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 transition"
              />
              <input
                type="number"
                placeholder="Precio"
                value={newProduct.price}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, price: e.target.value })
                }
                className="w-full px-4 py-3 rounded-lg bg-black border border-red-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 transition"
              />
              <input
                type="number"
                placeholder="Stock"
                value={newProduct.stock}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, stock: e.target.value })
                }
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
    </div>
  );
}
