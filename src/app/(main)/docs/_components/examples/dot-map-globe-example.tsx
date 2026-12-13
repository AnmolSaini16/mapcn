"use client";

import {
  Map,
  MapArc,
  MapDots,
  MapMarker,
  MarkerContent,
  MarkerLabel,
} from "@/registry/map";
import { useWorldData } from "@/lib/use-world-data";

const cities = {
  london: { name: "London", lng: -0.1276, lat: 51.5074 },
  newYork: { name: "New York", lng: -74.006, lat: 40.7128 },
  dakar: { name: "Dakar", lng: -17.4677, lat: 14.7167 },
  nairobi: { name: "Nairobi", lng: 36.8219, lat: -1.2921 },
  dubai: { name: "Dubai", lng: 55.2708, lat: 25.2048 },
};

const routes = [
  [cities.newYork, cities.london],
  [cities.dakar, cities.london],
  [cities.london, cities.nairobi],
  [cities.london, cities.dubai],
];

const arcs = routes.map(([from, to]) => ({
  id: `${from.name}-${to.name}`,
  from: [from.lng, from.lat] as [number, number],
  to: [to.lng, to.lat] as [number, number],
}));

export function DotMapGlobeExample() {
  const world = useWorldData();

  return (
    <div className="h-[420px] w-full">
      <Map
        blank
        projection={{ type: "globe" }}
        center={[2, 26]}
        zoom={1.25}
        scrollZoom={false}
        doubleClickZoom={false}
        touchZoomRotate={false}
        boxZoom={false}
      >
        {world && (
          <>
            <MapDots data={world} spacing={2} size={0.5} />
            <MapArc
              data={arcs}
              curvature={0.3}
              paint={{ "line-color": "#3b82f6", "line-opacity": 1 }}
              interactive={false}
            />
          </>
        )}
        {Object.values(cities).map((city) => (
          <MapMarker key={city.name} longitude={city.lng} latitude={city.lat}>
            <MarkerContent>
              <div className="size-2.5 rounded-full border-2 border-white bg-blue-500" />
              <MarkerLabel position={city === cities.london ? "top" : "bottom"}>
                {city.name}
              </MarkerLabel>
            </MarkerContent>
          </MapMarker>
        ))}
      </Map>
    </div>
  );
}
