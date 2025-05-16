import { FaBox, FaUsers, FaUserTie } from "react-icons/fa";
import { useEffect, useState } from "react";
import Cookies from "js-cookie";

export default function CardsInfo() {
  const [productCount, setProductCount] = useState(0);
  const [clientCount, setClientCount] = useState(0);
  const [workerCount, setWorkerCount] = useState(0);

  useEffect(() => {
    const token = Cookies.get("token");
    if (!token) {
      return;
    }
    const headers = {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
    };

    const API_URL = process.env.NEXT_PUBLIC_API_URL!;

    // Obtener productos
    fetch(`${API_URL}/products`, { headers })
      .then((res) => res.json())
      .then((data) => {
        const products = data?.data?.data;
        if (Array.isArray(products)) {
          setProductCount(products.length);
        } else {
          setProductCount(0);
        }
      })
      .catch((err) => console.error("Error al obtener productos:", err));

    // Obtener clientes
    fetch(`${API_URL}/users/role/client`, { headers })
      .then((res) => res.json())
      .then((data) => {
        setClientCount(data.length);
      })
      .catch((err) => console.error("Error al obtener clientes:", err));

    // Obtener trabajadores
    fetch(`${API_URL}/users/role/coach`, { headers })
      .then((res) => res.json())
      .then((data) => {
        setWorkerCount(data.length);
      })
      .catch((err) => console.error("Error al obtener trabajadores:", err));
  }, []);

  return (
    <div className="grid grid-cols-3 gap-4 mb-6">
      {/* Tarjeta de Productos */}
      <div className="bg-red-600 text-white p-6 rounded-2xl shadow-xl flex items-center">
        <FaBox className="text-4xl mr-4" />
        <div>
          <h2 className="text-2xl font-semibold">Productos</h2>
          <p className="text-lg">Total: {productCount}</p>
        </div>
      </div>

      {/* Tarjeta de Trabajadores */}
      <div className="bg-red-600 text-white p-6 rounded-2xl shadow-xl flex items-center">
        <FaUserTie className="text-4xl mr-4" />
        <div>
          <h2 className="text-2xl font-semibold">Trabajadores</h2>
          <p className="text-lg">Total: {workerCount}</p>
        </div>
      </div>

      {/* Tarjeta de Clientes */}
      <div className="bg-red-600 text-white p-6 rounded-2xl shadow-xl flex items-center">
        <FaUsers className="text-4xl mr-4" />
        <div>
          <h2 className="text-2xl font-semibold">Clientes</h2>
          <p className="text-lg">Total: {clientCount}</p>
        </div>
      </div>
    </div>
  );
}
