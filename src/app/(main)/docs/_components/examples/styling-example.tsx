"use client";

import {
  Map,
  MapGeoJSON,
  MapMarker,
  MarkerContent,
  MarkerLabel,
  useMap,
} from "@/registry/map";

const store = { lng: -73.9903, lat: 40.7359 };

const zoneColors = {
  light: "#171717",
  dark: "#fafafa",
};

export function StylingExample() {
  return (
    <div className="h-[400px] w-full">
      <Map center={[store.lng, store.lat]} zoom={13.2}>
        <DeliveryZone />

        <MapMarker longitude={store.lng} latitude={store.lat}>
          <MarkerContent>
            <div className="bg-primary ring-background size-3 rounded-full ring-2" />
            <MarkerLabel className="bg-background mb-2 rounded-md border px-2.5 py-1.5 text-xs shadow-sm">
              <p className="text-foreground font-medium">Union Square store</p>
              <p className="text-muted-foreground font-normal">
                Delivers within 1 km
              </p>
            </MarkerLabel>
          </MarkerContent>
        </MapMarker>
      </Map>
    </div>
  );
}

function DeliveryZone() {
  const { resolvedTheme } = useMap();
  const color = zoneColors[resolvedTheme];

  return (
    <MapGeoJSON
      data={circle([store.lng, store.lat], 1)}
      interactive={false}
      fillPaint={{ "fill-color": color, "fill-opacity": 0.08 }}
      linePaint={{
        "line-color": color,
        "line-width": 1.5,
        "line-dasharray": [2, 2],
      }}
    />
  );
}

function circle([lng, lat]: [number, number], km: number): GeoJSON.Polygon {
  const kmPerLng = 111.32 * Math.cos((lat * Math.PI) / 180);
  const ring = Array.from({ length: 65 }, (_, i): [number, number] => {
    const angle = (i / 64) * 2 * Math.PI;
    return [
      lng + (km / kmPerLng) * Math.cos(angle),
      lat + (km / 110.57) * Math.sin(angle),
    ];
  });
  return { type: "Polygon", coordinates: [ring] };
}
