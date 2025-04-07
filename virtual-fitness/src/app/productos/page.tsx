import ProductsSection from "../components/ListSection/ProductsSection";
import { products } from "@/data/productos";

export default function Productos() {
  // Obtener las categorías únicas a partir de los productos
  const categories = [...new Set(products.map((product) => product.category))];

  return (
    <div className="pt-[100px]">
      {categories.map((category) => (
        <ProductsSection
          key={category}
          title={category}
          items={products.filter((product) => product.category === category)}
        />
      ))}
    </div>
  );
}
