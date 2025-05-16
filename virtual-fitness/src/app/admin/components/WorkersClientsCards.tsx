"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Cookies from "js-cookie";

export default function WorkersClientsCards() {
  const [workers, setWorkers] = useState([]);
  const [clients, setClients] = useState([]);
  const [admins, setAdmins] = useState([]);

  const API_URL = process.env.NEXT_PUBLIC_API_URL!;

  const fetchUsersByRole = async (role, setState) => {
    const token = Cookies.get("token");

    try {
      const res = await fetch(`${API_URL}/users/role/${role}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      });

      if (!res.ok) throw new Error(`Error fetching ${role}s`);

      const data = await res.json();
      setState(data);
    } catch (error) {
      console.error(`Error fetching ${role}s:`, error);
    }
  };

  useEffect(() => {
    fetchUsersByRole("coach", setWorkers);
    fetchUsersByRole("client", setClients);
    fetchUsersByRole("admin", setAdmins);
  }, []);

  const renderList = (title, users) => (
    <div className="bg-red-600 p-4 rounded-2xl shadow-xl">
      <h2 className="text-xl font-bold text-white border-b border-red-400 pb-2">
        {title}
      </h2>
      <ul className="mt-3 space-y-3">
        {users.slice(0, 5).map((user) => (
          <li
            key={user.id}
            className="flex items-center gap-3 p-2 bg-red-500 rounded-lg transition-all duration-300 hover:bg-red-400"
          >
            <Image
              className="rounded-full border-2 border-white"
              src={
                user.image && user.image !== "null"
                  ? user.image
                  : "/Imagenes/default.jpg"
              }
              width={45}
              height={45}
              alt={`${user.name} ${user.surname}`}
            />

            <p className="text-lg font-medium text-white">
              {user.name} {user.surname}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <div className="h-full flex flex-col gap-6 bg-black p-4 rounded-2xl shadow-lg">
      {renderList("Trabajadores", workers)}
      {renderList("Clientes", clients)}
      {renderList("Administradores", admins)}
    </div>
  );
}
