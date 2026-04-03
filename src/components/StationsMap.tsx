import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { stations } from "../data/stations";

type Props = {
  userLat: number;
  userLng: number;
};

const StationsMap = ({ userLat, userLng }: Props) => {

  return (

    <MapContainer
      center={[userLat, userLng]}
      zoom={7}
      style={{ height: "450px", width: "100%" }}
    >

      <TileLayer
        attribution="© OpenStreetMap"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* Customer Location */}
      <Marker position={[userLat, userLng]}>
        <Popup>
          Customer Location
        </Popup>
      </Marker>

      {/* Station Locations */}
      {stations.map((station) => (

        <Marker
          key={station.id}
          position={[station.lat, station.lng]}
        >
          <Popup>
            🔋 {station.name}
            <br />
            {station.address}
          </Popup>
        </Marker>

      ))}

    </MapContainer>

  );

};

export default StationsMap;