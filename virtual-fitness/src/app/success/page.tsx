import { cookies } from "next/headers";
import Link from "next/link";

interface Product {
  id: number;
  name: string;
  price: number;
}

interface OrderItem {
  product: Product;
  qty: number;
  price: number;
}

interface Order {
  id: number;
  total: number;
  items: OrderItem[];
}

export default async function SuccessPage() {
  const cookieStore = cookies();
  const orderId = cookieStore.get("order_id")?.value;
  const token = cookieStore.get("token")?.value;

  if (!orderId || orderId === "undefined" || orderId.trim() === "" || !token) {
    return (
      <section className="min-h-screen flex items-center justify-center bg-white text-black">
        <div className="text-center">
          <h1 className="text-2xl font-bold">No se encontró tu pedido ❌</h1>
          <Link
            href="/productos"
            className="mt-4 inline-block text-red-500 underline"
          >
            Volver a la tienda
          </Link>
        </div>
      </section>
    );
  }

  let order: Order | null = null;

  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/order/get/${orderId}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        cache: "no-store",
      }
    );

    if (!res.ok) throw new Error("No autorizado o pedido no encontrado");

    const data = await res.json();
    order = data.order;
  } catch (error) {
    console.error("❌ Error cargando el pedido:", error);
  }

  if (!order) {
    return (
      <section className="min-h-screen flex items-center justify-center bg-white text-black">
        <div className="text-center">
          <h1 className="text-2xl font-bold">No se pudo cargar el pedido ❌</h1>
          <Link
            href="/productos"
            className="mt-4 inline-block text-red-500 underline"
          >
            Volver a la tienda
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen flex items-center justify-center bg-white text-black p-10">
      <div className="max-w-2xl w-full">
        <h1 className="text-4xl font-bold mb-4 text-center">
          ¡Gracias por tu compra! 🎉
        </h1>
        <p className="text-center mb-6">
          Pedido #{order.id} | Total: {Number(order.total).toFixed(2)} €
        </p>

        <ul className="divide-y divide-gray-200">
          {order.items.map((item, index) => (
            <li key={index} className="py-4 flex justify-between items-center">
              <div>
                <p className="font-semibold">{item.product.name}</p>
                <p className="text-sm text-gray-600">Cantidad: {item.qty}</p>
              </div>
              <p>{(item.price * item.qty).toFixed(2)} €</p>
            </li>
          ))}
        </ul>

        <Link
          href="/productos"
          className="block mt-8 px-6 py-3 bg-red-500 text-white rounded-lg text-center hover:bg-red-600 transition"
        >
          Volver a la tienda
        </Link>
      </div>
    </section>
  );
}
