import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { MapContainer, TileLayer, Marker, Polyline, useMap } from "react-leaflet";
import L from "leaflet";
import axios from "axios";

/* 🔥 IMPORT LIVE DATA */
import { useData } from "@/contexts/DataContext";

/* 🛵 SCOOTER ICON */
const scooterIcon = new L.Icon({
  iconUrl: "/scooter.png",
  iconSize: [50, 50],
  iconAnchor: [25, 25],
});

/* 📍 STATION ICON (NEW) */
const stationIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/684/684908.png",
  iconSize: [35, 35],
  iconAnchor: [17, 35],
});

/* 🔥 AUTO FIT ROUTE (NEW) */
const FitBounds = ({ coords }: { coords: [number, number][] }) => {
  const map = useMap();

  useEffect(() => {
    if (coords.length > 0) {
      map.fitBounds(coords);
    }
  }, [coords, map]);

  return null;
};

const StationRoute = () => {

  const location = useLocation();
  const { station, userLat, userLng } = location.state || {};

  const { batteries } = useData();

  if (!station) return <div>No Route Data</div>;

  const end: [number, number] = [station.lat, station.lng];

  const [routeCoords, setRouteCoords] = useState<[number, number][]>([]);

  /* 🔥 LIVE TRACKER */
  const liveBattery = batteries.length > 0 ? batteries[0] : null;

  const liveLat = Number(liveBattery?.latitude) || userLat;
  const liveLng = Number(liveBattery?.longitude) || userLng;

  const livePosition: [number, number] = [liveLat, liveLng];

  /* 🚀 FETCH ROUTE FROM LIVE LOCATION */
  useEffect(() => {

    if (!liveLat || !liveLng) return;

    const fetchRoute = async () => {
      try {

        const res = await axios.post(
          "https://api.openrouteservice.org/v2/directions/driving-car/geojson",
          {
            coordinates: [
              [liveLng, liveLat],   // ✅ LIVE LOCATION
              [station.lng, station.lat]
            ]
          },
          {
            headers: {
              Authorization: "eyJvcmciOiI1YjNjZTM1OTc4NTExMTAwMDFjZjYyNDgiLCJpZCI6IjRkMDkzNTFiZjE4OTRiYjk4MjJmNDc4OTg0ZDlmN2EzIiwiaCI6Im11cm11cjY0In0=",
              "Content-Type": "application/json"
            }
          }
        );

        const coords = res.data.features[0].geometry.coordinates.map(
          (c: any) => [c[1], c[0]]
        );

        setRouteCoords(coords);

      } catch (err) {
        console.log("Route error", err);
      }
    };

    fetchRoute();

  }, [station, liveLat, liveLng]);

  return (
    <div className="p-6">

      <h1 className="text-xl font-bold mb-4">
        Route to {station.name}
      </h1>

      <MapContainer
        center={livePosition}
        zoom={14}
        style={{ height: "500px", width: "100%" }}
      >

        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

        {/* 🔥 AUTO ZOOM */}
        <FitBounds coords={routeCoords} />

        {/* 🛵 LIVE SCOOTER */}
        <Marker position={livePosition} icon={scooterIcon} />

        {/* 📍 DESTINATION */}
        <Marker position={end} icon={stationIcon} />

        {/* 🔵 BLUE ROUTE */}
        <Polyline
          positions={routeCoords}
          pathOptions={{
            color: "#2563eb",
            weight: 6,
            opacity: 0.9
          }}
        />

      </MapContainer>

    </div>
  );
};

export default StationRoute;