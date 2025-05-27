'use client';

import { useEffect, useState } from "react";
import Hero from "./components/Hero/Hero";
import ProductsSection from "./components/ListSection/ProductsSection";
import GoogleReviews from "./components/Reviews/GoogleReviews";

interface Product {
  id: number;
  name: string;
  image: string;
  price: string;
  category: string;
  description: string;
  stock: number;
  created_at: string;
}

export default function Inicio() {
  const [popularProducts, setPopularProducts] = useState<Product[]>([]);
  const [newestProducts, setNewestProducts] = useState<Product[]>([]);

  const API_URL = process.env.NEXT_PUBLIC_API_URL!;

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch(`${API_URL}/products?sortBy=popularity&sortOrder=desc&page=1`);
        const json = await res.json();

        if (json?.data?.data) {
          const products = json.data.data.filter((p: Product) => p.stock > 0);
          setPopularProducts(products.slice(0, 4));
        }
      } catch (err) {
        console.error("Error cargando productos populares:", err);
      }
    };

    const fetchNewest = async () => {
      try {
        const res = await fetch(`${API_URL}/products?sortBy=created_at&sortOrder=desc&page=1`);
        const json = await res.json();

        if (json?.data?.data) {
          const products = json.data.data.filter((p: Product) => p.stock > 0);
          setNewestProducts(products.slice(0, 4));
        }
      } catch (err) {
        console.error("Error cargando novedades:", err);
      }
    };

    fetchProducts();
    fetchNewest();
  }, []);

  return (
    <div>
      <Hero />

      <ProductsSection title="LOS MÁS POPULARES" items={popularProducts} />

      <ProductsSection title="NOVEDADES" items={newestProducts} />

      <GoogleReviews />
    </div>
  );
}
