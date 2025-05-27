"use client";

import { useState, useEffect } from "react";
import ProductsSection from "../components/ListSection/ProductsSection";
import { Search } from "lucide-react";

export default function Productos() {
  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [sortOrder, setSortOrder] = useState("asc");
  const [currentPage, setCurrentPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");

  const API_URL = process.env.NEXT_PUBLIC_API_URL!;

  const fetchProducts = async () => {
    try {
      const res = await fetch(
        `${API_URL}/products?category=${selectedCategory}&sortBy=${sortBy}&sortOrder=${sortOrder}&page=${currentPage}&search=${encodeURIComponent(
          searchTerm
        )}`
      );

      const json = await res.json();

      const page = json.data;
      setProducts(Array.isArray(page.data) ? page.data.filter(p => p.stock > 0) : []);


      setCategories(Array.isArray(json.categories) ? json.categories : []);

      if (json.meta) {
        setCurrentPage(json.meta.current_page);
        setLastPage(json.meta.last_page);
      }
    } catch (err) {
      console.error("Error fetching products:", err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [selectedCategory, sortBy, sortOrder, currentPage, searchTerm]);

  const prevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const nextPage = () => {
    if (currentPage < lastPage) setCurrentPage(currentPage + 1);
  };

  return (
    <div className="pt-[100px]">
      {/* Filtros */}
      <div className="filters flex flex-col md:flex-row justify-between items-center p-4 bg-white shadow-md rounded-lg mb-8 mx-4 md:mx-20 gap-4 md:gap-0">
        {/* Selector de Categoría */}
        <select
          className="text-black bg-gray-100 p-2 rounded-lg shadow-sm hover:bg-gray-200 transition-all"
          onChange={(e) => {
            setSelectedCategory(e.target.value);
            setCurrentPage(1);
          }}
          value={selectedCategory}
        >
          <option className="text-black" value="">
            Todas las categorías
          </option>
          {categories.map((cat) => (
            <option className="text-black" key={cat} value={cat}>
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </option>
          ))}
        </select>

        {/* Selector de Orden */}
        <div className="flex space-x-4">
          <select
            className="text-black bg-gray-100 p-2 rounded-lg shadow-sm hover:bg-gray-200 transition-all"
            onChange={(e) => {
              setSortBy(e.target.value);
              setCurrentPage(1);
            }}
            value={sortBy}
          >
            <option className="text-black" value="name">
              Nombre
            </option>
            <option className="text-black" value="price">
              Precio
            </option>
          </select>

          <select
            className="text-black bg-gray-100 p-2 rounded-lg shadow-sm hover:bg-gray-200 transition-all"
            onChange={(e) => {
              setSortOrder(e.target.value);
              setCurrentPage(1);
            }}
            value={sortOrder}
          >
            <option className="text-black" value="asc">
              Ascendente
            </option>
            <option className="text-black" value="desc">
              Descendente
            </option>
          </select>
        </div>

        {/* Buscador */}
        <div className="relative">
          <input
            type="text"
            placeholder="Buscar producto..."
            className="text-black bg-gray-100 p-2 pr-10 rounded-lg shadow-sm hover:bg-gray-200 transition-all"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
          />
          <Search className="absolute right-2 top-2.5 h-5 w-5 text-gray-500" />
        </div>
      </div>

      {/* Productos filtrados */}
      <ProductsSection title="Productos" items={products} />

      {/* Paginación */}
      <div className="flex items-center justify-center space-x-4 mt-6">
        <button
          onClick={prevPage}
          disabled={currentPage <= 1}
          className="px-4 py-2 bg-red-500 rounded text-white disabled:opacity-50"
        >
          Anterior
        </button>
        <span>
          Página {currentPage} de {lastPage}
        </span>
        <button
          onClick={nextPage}
          disabled={currentPage >= lastPage}
          className="px-4 py-2 bg-red-500 rounded text-white disabled:opacity-50"
        >
          Siguiente
        </button>
      </div>
    </div>
  );
}