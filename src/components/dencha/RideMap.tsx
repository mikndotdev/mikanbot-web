import "leaflet/dist/leaflet.css";
import type { LatLngTuple } from "leaflet";
import { CircleMarker, MapContainer, Polyline, TileLayer, Tooltip } from "react-leaflet";
import type { TripDetail } from "@/lib/types";

interface RideMapProps {
  map: TripDetail["map"];
  boarding: string;
  alighting: string;
}

export default function RideMap({ map, boarding, alighting }: RideMapProps) {
  const located = map.stations.flatMap((station) =>
    station.lat === null || station.lng === null
      ? []
      : [{ name: station.name, position: [station.lat, station.lng] as LatLngTuple }],
  );

  const trackPath = map.path && map.path.length > 1 ? map.path : null;

  if (located.length === 0 && !trackPath) {
    return <p className="opacity-80">No location data for this ride.</p>;
  }

  const positions = trackPath ?? located.map((station) => station.position);
  const endpoints = new Set([boarding, alighting]);

  return (
    <>
      <MapContainer
        className="h-96 w-full rounded-xl"
        bounds={positions.length > 1 ? positions : undefined}
        boundsOptions={{ padding: [32, 32] }}
        center={positions.length === 1 ? positions[0] : undefined}
        zoom={positions.length === 1 ? 13 : undefined}
        scrollWheelZoom={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          className="[filter:invert(1)_hue-rotate(180deg)_brightness(0.85)_contrast(0.9)]"
        />
        <Polyline positions={positions} pathOptions={{ color: "#ff9900", weight: 4 }} />
        {located
          .filter((station) => !endpoints.has(station.name))
          .map((station, index) => (
            <CircleMarker
              key={`${station.name}-${index}`}
              center={station.position}
              radius={3}
              pathOptions={{ color: "#ff9900", fillColor: "#2d1800", fillOpacity: 1, weight: 2 }}
            >
              <Tooltip>{station.name}</Tooltip>
            </CircleMarker>
          ))}
        {located
          .filter((station) => endpoints.has(station.name))
          .map((station) => (
            <CircleMarker
              key={station.name}
              center={station.position}
              radius={8}
              pathOptions={{ color: "#ffffff", fillColor: "#ff7700", fillOpacity: 1, weight: 3 }}
            >
              <Tooltip permanent direction="top" offset={[0, -8]}>
                {station.name === boarding ? "乗車" : "降車"} {station.name}
              </Tooltip>
            </CircleMarker>
          ))}
      </MapContainer>
      {map.credit && <p className="px-4 py-2 text-xs opacity-80">{map.credit}</p>}
    </>
  );
}
