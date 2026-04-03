import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../../firebase";
import LiveMap from "../../components/LiveMap";

import {
  User,
  Phone,
  Mail,
  CreditCard,
  Battery
} from "lucide-react";

/* 🔥 USE GLOBAL LIVE DATA */
import { useData } from "@/contexts/DataContext";

const CustomerView = () => {

  const { uid } = useParams<{ uid: string }>();
  const { batteries } = useData();

  const [customer, setCustomer] = useState<any>(null);
  const [batteryData, setBatteryData] = useState<any>(null);

  /* ---------- LOAD CUSTOMER ---------- */
  useEffect(() => {

    const fetchCustomer = async () => {

      if (!uid) return;

      try {
        const ref = doc(db, "users", uid);
        const snap = await getDoc(ref);

        if (snap.exists()) {
          setCustomer(snap.data());
        }

      } catch (error) {
        console.error("Customer fetch error:", error);
      }

    };

    fetchCustomer();

  }, [uid]);

  /* 🔥 USE LIVE BATTERY DATA */
  useEffect(() => {

    if (batteries.length > 0) {

      const live = batteries[0]; // TEMP (single battery)

      setBatteryData({
        battery_id: live.id,
        voltage: live.voltage ?? "--",
        current: live.current ?? "--",
        temperature: live.temperature ?? "--",
        soc: live.charge ?? "--",
        soh: live.health ?? "--",
        speed: live.speed ?? 0,
        altitude: 0,
        lat: live.latitude ?? 0,
        lng: live.longitude ?? 0
      });
    }

  }, [batteries]);

  /* ---------- SAFE VALUES ---------- */

  const lat = Number(batteryData?.lat) || 0;
  const lng = Number(batteryData?.lng) || 0;

  const isValidLocation =
    !isNaN(lat) &&
    !isNaN(lng) &&
    lat !== 0 &&
    lng !== 0;

  const speed = Number(batteryData?.speed) || 0;
  const altitude = Number(batteryData?.altitude) || 0;

  /* 🔥 SAFE LOADING */
  if (!batteryData) {
    return (
      <div className="p-6 text-gray-500">
        Waiting for live battery data...
      </div>
    );
  }

  return (

    <div className="p-8 space-y-8 max-w-6xl mx-auto">

      <h1 className="text-3xl font-bold">
        Customer Battery Details
      </h1>

      {/* CUSTOMER INFO */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 shadow">

        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <User /> Customer Information
        </h2>

        <div className="grid md:grid-cols-2 gap-4">

          <div className="flex items-center gap-2">
            <User className="text-blue-500" />
            <span><b>Name:</b> {customer?.name || "N/A"}</span>
          </div>

          <div className="flex items-center gap-2">
            <Mail className="text-blue-500" />
            <span><b>Email:</b> {customer?.email || "N/A"}</span>
          </div>

          <div className="flex items-center gap-2">
            <Phone className="text-blue-500" />
            <span><b>Phone:</b> {customer?.phone || "N/A"}</span>
          </div>

          <div className="flex items-center gap-2">
            <CreditCard className="text-blue-500" />
            <span><b>Aadhar:</b> {customer?.aadhar || "N/A"}</span>
          </div>

        </div>

      </div>

      {/* BATTERY INFO */}
      <div className="bg-green-50 border border-green-200 rounded-xl p-6 shadow">

        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <Battery /> Battery Information
        </h2>

        <div className="grid md:grid-cols-3 gap-4">

          <div><b>Battery ID:</b> {batteryData.battery_id}</div>
          <div><b>Voltage:</b> {batteryData.voltage} V</div>
          <div><b>Current:</b> {batteryData.current} A</div>
          <div><b>Temperature:</b> {batteryData.temperature} °C</div>
          <div><b>SOC:</b> {batteryData.soc} %</div>
          <div><b>SOH:</b> {batteryData.soh} %</div>
          <div><b>Speed:</b> {speed} km/h</div>
          <div><b>Altitude:</b> {altitude} m</div>

        </div>

      </div>

      {/* LIVE GPS */}
      <div className="bg-purple-50 border border-purple-200 rounded-xl p-6 shadow">

        <h2 className="text-xl font-semibold mb-4">
          📍 Live GPS Location
        </h2>

        {!isValidLocation ? (

          <div className="text-gray-500">
            Waiting for valid GPS data...
          </div>

        ) : (

          <>
            <div className="mb-4">
              <b>Latitude:</b> {lat} | <b>Longitude:</b> {lng}
            </div>

            <LiveMap lat={lat} lng={lng} />

          </>

        )}

      </div>

    </div>
  );
};

export default CustomerView;