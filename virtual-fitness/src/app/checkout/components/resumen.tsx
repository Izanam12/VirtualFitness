export default function Resumen() {
    return (
      <div className="bg-black border border-red-500 p-6 rounded-lg shadow-md w-full">
        <h2 className="text-lg font-semibold">Sumario</h2>
        <div className="flex justify-between text-gray-200 mt-2">
          <span>Subtotal</span>
          <span>29,90 €</span>
        </div>
        <div className="flex justify-between text-gray-200 mt-1">
          <span>Envío</span>
          <span>Gratis</span>
        </div>
        <hr className="my-2" />
        <div className="flex justify-between text-lg font-bold">
          <span>Total</span>
          <span>29,90 €</span>
        </div>
        <button className="w-full bg-red-600 text-white py-2 mt-4 rounded-lg hover:bg-red-700">
          Finalizar compra
        </button>
      </div>
    );
  }