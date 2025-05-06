"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";
import { ShoppingBasket } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Product } from "@/data/productos";

interface ProductsSectionProps {
  title: string;
  items: Product[];
}

const ProductsSection: React.FC<ProductsSectionProps> = ({ title, items }) => {
  return (
    <section className="list-section px-4 md:px-10 lg:px-20 py-10">
      <motion.h2
        className="text-2xl font-bold mb-6 text-white"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {title}
      </motion.h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {items.map((item, index) => (
          <motion.div
            key={item.id}
            className="bg-white p-4 shadow-lg rounded-lg flex flex-col items-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ scale: 1.05 }}
          >
            <Link href={`/producto/${item.id}`} className="w-full">
              <div className="relative w-full h-64 cursor-pointer overflow-hidden rounded-t-lg">
                <Image
                  src={
                    item.image && item.image !== "null" && item.image !== ""
                      ? item.image
                      : "/Imagenes/default-product.jpg"
                  }
                  width={400}
                  height={400}
                  alt={item.name}
                  className="rounded-lg border"
                />
              </div>
              <h3 className="mt-4 text-lg text-black font-semibold text-center">
                {item.name}
              </h3>
            </Link>
            <p className="text-black font-bold">${item.price}</p>
            <motion.button
              className="mt-4 flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition duration-300 cursor-pointer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => {
                // Aquí puedes también llamar a una función que agregue el producto al carrito real
                toast.success(`${item.name} agregado al carrito`);
              }}
            >
              <ShoppingBasket className="w-5 h-5" />
              Agregar al Carrito
            </motion.button>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ProductsSection;
