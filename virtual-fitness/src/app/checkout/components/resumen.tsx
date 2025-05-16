interface ResumenProps {
  cart?: {
    id: number;
    qty: number;
    product: {
      price: number | string;
    };
  }[];
}

export default function Resumen({ cart = [] }: ResumenProps) {
  const subtotal = cart.reduce((acc, item) => {
    const price = Number(item.product?.price ?? 0);
    return acc + price * item.qty;
  }, 0);

  const gestion: number = 0;
  const total = subtotal + gestion;

  return (
    <div className="bg-black border border-red-500 p-6 rounded-lg shadow-md w-full">
      <h2 className="text-lg font-semibold text-white">Sumario</h2>

      <div className="flex justify-between text-gray-200 mt-2">
        <span>Subtotal</span>
        <span>{subtotal.toFixed(2)} €</span>
      </div>

      <div className="flex justify-between text-gray-200 mt-1">
        <span>Gestión</span>
        <span>{gestion === 0 ? "Gratis" : `${gestion.toFixed(2)} €`}</span>
      </div>

      <hr className="my-2 border-gray-700" />

      <div className="flex justify-between text-lg font-bold text-white">
        <span>Total</span>
        <span>{total.toFixed(2)} €</span>
      </div>

      <button className="w-full bg-red-600 text-white py-2 mt-4 rounded-lg hover:bg-red-700">
        Finalizar compra
      </button>
    </div>
  );
}
