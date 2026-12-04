import "leaflet/dist/leaflet.css";
import type { CircleMarkerOptions, LatLngTuple } from "leaflet";
import { CircleMarker, MapContainer, Polyline, TileLayer, Tooltip } from "react-leaflet";
import type { TripDetail } from "@/lib/types";

const GSI_ATTRIBUTION =
  '<a href="https://maps.gsi.go.jp/development/ichiran.html" target="_blank" rel="noreferrer">地理院タイル</a>';

const escapeHtml = (text: string) =>
  text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

type StationKind = "passed" | "unknown" | "stopped";

const stationMarkers: Record<
  StationKind,
  { radius: number; pathOptions: CircleMarkerOptions; label: (name: string) => string }
> = {
  passed: {
    radius: 2.5,
    pathOptions: {
      color: "#ff9900",
      opacity: 0.6,
      fillColor: "#2d1800",
      fillOpacity: 1,
      weight: 1.5,
    },
    label: (name) => `${name}（通過）`,
  },
  unknown: {
    radius: 3,
    pathOptions: { color: "#ff9900", fillColor: "#2d1800", fillOpacity: 1, weight: 2 },
    label: (name) => name,
  },
  stopped: {
    radius: 4.5,
    pathOptions: { color: "#2d1800", fillColor: "#ff9900", fillOpacity: 1, weight: 2 },
    label: (name) => name,
  },
};

const drawOrder: StationKind[] = ["passed", "unknown", "stopped"];

const stationKind = (stopped: boolean | null | undefined): StationKind =>
  stopped === true ? "stopped" : stopped === false ? "passed" : "unknown";

interface RideMapProps {
  map: TripDetail["map"];
  boarding: string;
  alighting: string;
}

export default function RideMap({ map, boarding, alighting }: RideMapProps) {
  const located = map.stations.flatMap((station) =>
    station.lat === null || station.lng === null
      ? []
      : [
          {
            name: station.name,
            position: [station.lat, station.lng] as LatLngTuple,
            kind: stationKind(station.stopped),
          },
        ],
  );

  const trackPath = map.path && map.path.length > 1 ? map.path : null;

  if (located.length === 0 && !trackPath) {
    return <p className="opacity-80">No location data for this ride.</p>;
  }

  const positions = trackPath ?? located.map((station) => station.position);
  const endpoints = new Set([boarding, alighting]);

  return (
    <MapContainer
      className="isolate h-96 w-full rounded-xl"
      bounds={positions.length > 1 ? positions : undefined}
      boundsOptions={{ padding: [32, 32] }}
      center={positions.length === 1 ? positions[0] : undefined}
      zoom={positions.length === 1 ? 13 : undefined}
    >
      <TileLayer
        attribution={GSI_ATTRIBUTION}
        url="https://cyberjapandata.gsi.go.jp/xyz/pale/{z}/{x}/{y}.png"
        minZoom={5}
        maxNativeZoom={18}
        className="[filter:invert(1)_hue-rotate(180deg)_brightness(0.85)_contrast(0.9)]"
      />
      <Polyline
        positions={positions}
        pathOptions={{ color: "#ff9900", weight: 4 }}
        attribution={map.credit ? escapeHtml(map.credit) : undefined}
      />
      {drawOrder.flatMap((kind) =>
        located
          .filter((station) => station.kind === kind && !endpoints.has(station.name))
          .map((station, index) => (
            <CircleMarker
              key={`${kind}-${station.name}-${index}`}
              center={station.position}
              radius={stationMarkers[kind].radius}
              pathOptions={stationMarkers[kind].pathOptions}
            >
              <Tooltip>{stationMarkers[kind].label(station.name)}</Tooltip>
            </CircleMarker>
          )),
      )}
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
  );
}
