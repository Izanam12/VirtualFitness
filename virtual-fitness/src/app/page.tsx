import Hero from "./components/Hero/Hero";
import OffersSection from "./components/ListSection/OffersSection";
import ProductsSection from "./components/ListSection/ProductsSection";
import GoogleReviews from "./components/Reviews/GoogleReviews";

export default function Inicio() {
  return (
    <div>
      <Hero />
      <ProductsSection
        title="LOS MAS POPULARES"
        items={[
          {
            id: 1,
            image: "/Imagenes/test.png",
            name: "Protein Whey - 1700 g",
            price: "32,99 €",
            category: "PROTEÍNA",
            description: "Lorem",
          },
          {
            id: 2,
            image: "/Imagenes/test.png",
            name: "Creatine Monohydrate - 300g",
            price: "29,90 €",
            category: "PROTEÍNA",
            description: "Lorem",
          },
          {
            id: 3,
            image: "/Imagenes/test.png",
            name: "Tech Performance - 2200g",
            price: "44,90 €",
            category: "PROTEÍNA",
            description: "Lorem",
          },
          {
            id: 4,
            image: "/Imagenes/test.png",
            name: "Proteina Premium - 1500g",
            price: "39,99 €",
            category: "PROTEÍNA",
            description: "Lorem",
          },
        ]}
      />
      <OffersSection
        title="OFERTAS ESPECIALES"
        items={[
          {
            id: 1,
            image: "/Imagenes/test.png",
            name: "Protein Whey - 1700 g",
            price: "32,99 €",
            category: "PROTEÍNA",
            description: "Lorem",
          },
          {
            id: 2,
            image: "/Imagenes/test.png",
            name: "Creatine Monohydrate - 300g",
            price: "29,90 €",
            category: "PROTEÍNA",
            description: "Lorem",
          },
        ]}
      />
      <ProductsSection
        title="NOVEDADES"
        items={[
          {
            id: 5,
            image: "/Imagenes/test.png",
            name: "Protein Whey - 1700 g",
            price: "32,99 €",
            category: "PROTEÍNA",
            description: "Lorem",
          },
          {
            id: 6,
            image: "/Imagenes/test.png",
            name: "Creatine Monohydrate - 300g",
            price: "29,90 €",
            category: "PROTEÍNA",
            description: "Lorem",
          },
          {
            id: 7,
            image: "/Imagenes/test.png",
            name: "Tech Performance - 2200g",
            price: "44,90 €",
            category: "PROTEÍNA",
            description: "Lorem",
          },
          {
            id: 8,
            image: "/Imagenes/test.png",
            name: "Proteina Premium - 1500g",
            price: "39,99 €",
            category: "PROTEÍNA",
            description: "Lorem",
          },
        ]}
      />
      <GoogleReviews />
    </div>
  );
}
