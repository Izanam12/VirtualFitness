"use client";

import { useState } from "react";
import CardsInfo from "./components/CardsInfo";
import ProductTable from "./components/ProductTable";
import Sidebar from "./components/Sidebar";
import WorkersClientsCards from "./components/WorkersClientsCards"; // Nuevo componente
import WorkersTable from "./components/WorkersTable";
import ClientsTable from "./components/ClientsTable";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("dashboard");

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Contenido Principal */}
      <div className="flex-1 p-6 ml-64">
        <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>

        {activeTab === "dashboard" && (
          <div>
            {/* Tarjetas generales */}
            <CardsInfo />

            {/* Contenedor FLEX para la tabla y las tarjetas laterales */}
            <div className="flex gap-6">
              {/* Tabla de productos */}
              <div className="flex-1">
                <ProductTable showAllProducts={false} />{" "}
                {/* Solo 5 productos */}
              </div>

              {/* Tarjetas de Trabajadores y Clientes alineadas a la tabla */}
              <div className="w-1/4 h-full">
                <WorkersClientsCards />
              </div>
            </div>
          </div>
        )}

        {activeTab === "products" && <ProductTable showAllProducts={true} />}
        {activeTab === "workers" && (
          <WorkersTable/>
        )}
        {activeTab === "clients" && (
          <ClientsTable/>
        )}
      </div>
    </div>
  );
}
