"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import CardsInfo from "./components/CardsInfo";
import ProductTable from "./components/ProductTable";
import Sidebar from "./components/Sidebar";
import WorkersClientsCards from "./components/WorkersClientsCards";
import WorkersTable from "./components/WorkersTable";
import ClientsTable from "./components/ClientsTable";
import OrderTable from "./components/OrderTable";
import BookingsTable from "./components/BookingsTable";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [isAuthorized, setIsAuthorized] = useState(false);
  const router = useRouter();

  const API_URL = process.env.NEXT_PUBLIC_API_URL!;

  useEffect(() => {
    const token = Cookies.get("token");

    if (!token) {
      router.push("/login");
      return;
    }

    const fetchUser = async () => {
      try {
        const res = await fetch(`${API_URL}/user`, {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        });

        if (!res.ok) throw new Error("No autorizado");

        const user = await res.json();

        if (user.role !== "admin" && user.role !== "coach") {
          router.push("/");
        } else {
          setIsAuthorized(true);
        }
      } catch (err) {
        router.push("/login");
      }
    };

    fetchUser();
  }, []);

  if (!isAuthorized) return null;
  return (
    <div className="flex h-screen">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <div className="flex-1 p-6 ml-64">
        <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>

        {activeTab === "dashboard" && (
          <div className="flex gap-6">
            <div className="flex-1">
              <CardsInfo />
              <ProductTable showAllProducts={false} />
            </div>
            <div className="w-1/4 h-full">
              <WorkersClientsCards />
            </div>
          </div>
        )}

        {activeTab === "products" && <ProductTable showAllProducts={true} />}
        {activeTab === "workers" && <WorkersTable />}
        {activeTab === "bookings" && <BookingsTable />}
        {activeTab === "clients" && <ClientsTable />}
        {activeTab === "orders" && <OrderTable />}
      </div>
    </div>
  );
}
