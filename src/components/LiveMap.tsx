import React, { useEffect } from "react";
import { MapContainer, TileLayer, Marker, useMap } from "react-leaflet";

const RecenterMap = ({ lat, lng }: any) => {
  const map = useMap();

  useEffect(() => {
    if (lat && lng) {
      map.setView([lat, lng]);
    }
  }, [lat, lng, map]);

  return null;
};

const LiveMap = ({ lat, lng }: any) => {

  if (!lat || !lng || lat === 0 || lng === 0) {
    return <div>Waiting for GPS data...</div>;
  }

  return (
    <MapContainer
      center={[lat, lng]}
      zoom={15}
      style={{ height: "350px", width: "100%" }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <RecenterMap lat={lat} lng={lng} />

      <Marker position={[lat, lng]} />
    </MapContainer>
  );
};

export default LiveMap;