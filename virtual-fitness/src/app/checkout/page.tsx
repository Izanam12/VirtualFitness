import Carrito from "./components/carrito";
import Resumen from "./components/resumen";

export default function Checkout() {
  return (
    <div className="pt-[100px] px-20 py-10">
      <h1 className="text-2xl font-bold">TU CARRITO</h1>
      <p className="text-gray-200 mb-5"># productos</p>
      <div className="flex gap-6">
        <div className="w-3/5">
          <Carrito />
        </div>
        <div className="w-2/5">
          <Resumen />
        </div>
      </div>
    </div>
  );
}