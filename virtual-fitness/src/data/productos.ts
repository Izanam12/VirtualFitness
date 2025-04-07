export interface Product {
  stock: number;
  id: number;
  name: string;
  price: string;
  image: string;
  category: string;
  description: string;
}

export const products: Product[] = [
  { id: 1, image: "/Imagenes/test.png", name: "Protein Whey - 1700 g", price: "32,99 €", category: "PROTEÍNA", description:"Proteína Whey de alta calidad, ideal para aumentar la masa muscular y la recuperación post-entrenamiento." },
  { id: 2, image: "/Imagenes/test.png", name: "Creatine Monohydrate - 300g", price: "29,90 €", category: "CREATINA", description:"Creatina Monohidratada para mejorar el rendimiento en entrenamientos de alta intensidad y fuerza." },
  { id: 3, image: "/Imagenes/test.png", name: "Tech Performance - 2200g", price: "44,90 €", category: "PROTEÍNA", description:"Proteína avanzada con fórmula mejorada para el máximo rendimiento y nutrición muscular." },
  { id: 4, image: "/Imagenes/test.png", name: "Proteína Premium - 1500g", price: "39,99 €", category: "PROTEÍNA", description:"Proteína Premium con altos niveles de aminoácidos esenciales, ideal para la recuperación y crecimiento muscular." },
  { id: 5, image: "/Imagenes/test.png", name: "Multivitaminas + Minerales", price: "19,99 €", category: "VITAMINAS", description:"Complejo vitamínico y mineral para cubrir las necesidades diarias de micronutrientes esenciales." },
  { id: 6, image: "/Imagenes/test.png", name: "Omega 3 - 1000 mg", price: "12,99 €", category: "SUPLEMENTOS", description:"Ácidos grasos Omega 3 para mejorar la salud cardiovascular y apoyar la función cerebral." },
  { id: 7, image: "/Imagenes/test.png", name: "L-Carnitina - 500mg", price: "23,99 €", category: "QUEMADORES", description:"Suplemento para favorecer la quema de grasa y la mejora del rendimiento en ejercicios aeróbicos." },
  { id: 8, image: "/Imagenes/test.png", name: "Pre-Workout Boost", price: "39,99 €", category: "PRE-ENTRENO", description:"Fórmula energizante para mejorar la resistencia y la concentración durante entrenamientos intensos." },
  { id: 9, image: "/Imagenes/test.png", name: "Glutamina - 300g", price: "29,90 €", category: "RECUPERACIÓN", description:"Aminoácido esencial para la recuperación muscular y la prevención de la fatiga post-entrenamiento." },
  { id: 10, image: "/Imagenes/test.png", name: "BCAA 2:1:1 - 500g", price: "39,99 €", category: "BCAA", description:"Aminoácidos ramificados en proporción 2:1:1, ideales para la recuperación y preservación muscular." },
  { id: 11, image: "/Imagenes/test.png", name: "Proteína Vegana - 1000g", price: "34,99 €", category: "PROTEÍNA", description:"Proteína 100% vegetal, ideal para veganos o personas con intolerancia a la lactosa." },
  { id: 12, image: "/Imagenes/test.png", name: "Creatina Micronizada - 500g", price: "39,99 €", category: "CREATINA", description:"Creatina micronizada para una mejor absorción y aumento de la fuerza muscular en entrenamientos." },
  { id: 13, image: "/Imagenes/test.png", name: "Vitamina D3 - 2000 IU", price: "14,90 €", category: "VITAMINAS", description:"Vitamina D3 para el apoyo al sistema inmunológico y la salud ósea." },
  { id: 14, image: "/Imagenes/test.png", name: "Proteína de Huevo - 1000g", price: "27,99 €", category: "PROTEÍNA", description:"Proteína de huevo de alta calidad, ideal para la construcción muscular y la recuperación." },
  { id: 15, image: "/Imagenes/test.png", name: "Isotónico Energy Drink", price: "19,99 €", category: "ENERGÍA", description:"Bebida isotónica para mantener la hidratación y aportar energía durante entrenamientos largos." },
  { id: 16, image: "/Imagenes/test.png", name: "Caseína - 1200g", price: "39,99 €", category: "PROTEÍNA", description:"Proteína de liberación lenta para tomar antes de dormir y favorecer la recuperación durante la noche." },
  { id: 17, image: "/Imagenes/test.png", name: "L-Arginina - 500mg", price: "16,99 €", category: "SUPLEMENTOS", description:"Aminoácido que favorece la vasodilatación, mejorando el flujo sanguíneo y el rendimiento físico." },
  { id: 18, image: "/Imagenes/test.png", name: "BCAA 2:1:1 - 500g", price: "39,99 €", category: "BCAA", description:"Aminoácidos esenciales para evitar la degradación muscular durante el ejercicio intenso." },
];
