'use client';

import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { InsectObservation } from "@/types";
import 'leaflet/dist/leaflet.css';

// Fix leaflet marker icons (for Vite/Next.js compatibility)
delete (L.Icon.Default.prototype as unknown as { _getIconUrl: unknown })._getIconUrl;


L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

export default function MapBlock({ data }: Readonly<{ data: InsectObservation[] }>) {
  return (
    <div className="h-[500px] w-full rounded-lg overflow-hidden shadow-md">
      <MapContainer
        center={[-6.6, 106.8]}
        zoom={11}
        scrollWheelZoom={false}
        className="h-full w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {data
          .filter((obs) =>
            obs.location?.latitude !== undefined &&
            obs.location?.longitude !== undefined
          )
          .map((obs) => (
            <Marker
              key={obs.id}
              position={[obs.location.latitude, obs.location.longitude]}
            >
              <Popup>
                <strong>
                  {obs.genus} <i>{obs.species}</i>
                </strong>
                <br />
                {obs.location.region || "Unknown region"}
                <br />
                Tags: {obs.tags?.join(", ") || "None"}
              </Popup>
            </Marker>
          ))}
      </MapContainer>
    </div>
  );
}
