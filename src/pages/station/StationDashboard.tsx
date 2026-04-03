import React, { useEffect, useState } from "react";
import { collection, query, where, getDocs } from "firebase/firestore";
import { db } from "../../firebase";
import { useNavigate } from "react-router-dom";

type Customer = {
  id: string;
  email?: string;
};

type TrackerData = {
  Battery_ID?: string;
  voltage?: number;
  temperature?: number;
  speed?: number;
  altitude?: number;
};

const API_URL = "http://44.222.191.108:5000/data";

const StationDashboard: React.FC = () => {

  const navigate = useNavigate();

  const [customers, setCustomers] = useState<Customer[]>([]);
  const [tracker, setTracker] = useState<TrackerData | null>(null);
  const [lastUpdated, setLastUpdated] = useState<string>("");

  /* ---------- LOAD CUSTOMERS ---------- */
  useEffect(() => {

    const loadCustomers = async () => {
      try {

        const q = query(
          collection(db, "users"),
          where("role", "==", "customer")
        );

        const snapshot = await getDocs(q);

        const list: Customer[] = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...(doc.data() as Customer)
        }));

        setCustomers(list);

      } catch (error) {
        console.error("Customer fetch error:", error);
      }
    };

    loadCustomers();

  }, []);

  /* ---------- LIVE DATA ---------- */
  useEffect(() => {

    const loadData = async () => {
      try {

        const res = await fetch(API_URL + "?t=" + Date.now());
        const data = await res.json();

        setTracker(data);
        setLastUpdated(new Date().toLocaleTimeString());

      } catch (error) {
        console.error("API error:", error);
      }
    };

    loadData();
    const interval = setInterval(loadData, 1000);

    return () => clearInterval(interval);

  }, []);

  const openCustomer = (id: string) => {
    navigate("/station/customer-view/" + id);
  };

  return (

    <div className="p-6 space-y-6">

      {/* HEADER */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">
          Station Owner Dashboard
        </h1>

        <div className="text-sm flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-green-600">Live</span>
          <span className="text-gray-400">
            • Updated {lastUpdated}
          </span>
        </div>
      </div>

      {/* TABLE */}
      <div className="bg-white shadow-lg rounded-xl border overflow-hidden">

        <table className="w-full text-sm">

          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">Customer</th>
              <th className="p-3 text-left">Battery</th>
              <th className="p-3 text-left">Voltage</th>
              <th className="p-3 text-left">Temperature</th>
              <th className="p-3 text-left">Speed</th>
              <th className="p-3 text-left">Altitude</th>
            </tr>
          </thead>

          <tbody>

            {customers.map((customer, index) => {

              /* 🔥 ONLY FIRST USER GETS LIVE DATA */
              const isActiveUser = index === 0 && tracker;

              return (
                <tr key={customer.id} className="border-t hover:bg-gray-50">

                  <td className="p-3">
                    <span
                      className="text-blue-600 cursor-pointer hover:underline"
                      onClick={() => openCustomer(customer.id)}
                    >
                      {customer.email || "Customer"}
                    </span>
                  </td>

                  <td className="p-3 font-medium">
                    {isActiveUser ? tracker?.Battery_ID : "N/A"}
                  </td>

                  <td className="p-3">
                    {isActiveUser ? tracker?.voltage : "--"} V
                  </td>

                  <td className="p-3">
                    {isActiveUser ? tracker?.temperature : "--"} °C
                  </td>

                  <td className="p-3">
                    {isActiveUser ? tracker?.speed : 0} km/h
                  </td>

                  <td className="p-3">
                    {isActiveUser ? tracker?.altitude : 0} m
                  </td>

                </tr>
              );

            })}

          </tbody>

        </table>

      </div>

    </div>

  );

};

export default StationDashboard;