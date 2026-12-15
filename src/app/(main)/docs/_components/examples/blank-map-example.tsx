"use client";

import {
  Map,
  MapGeoJSON,
  MapMarker,
  MarkerContent,
  useMap,
} from "@/registry/map";
import { WORLD_GEOJSON } from "@/lib/use-world-data";

const usersByCountry = {
  USA: 12400,
  BRA: 6800,
  AUS: 4100,
  GBR: 3600,
  DEU: 3100,
  CAN: 2900,
  FRA: 2200,
  JPN: 2000,
  MEX: 1400,
  ZAF: 900,
};

const labels = [
  { name: "United States", users: "12.4k", lng: -98.5, lat: 39.5 },
  { name: "Brazil", users: "6.8k", lng: -51.9, lat: -10.5 },
  { name: "Australia", users: "4.1k", lng: 134, lat: -25 },
];

const colors = {
  light: { low: "#e5e5e5", high: "#525252" },
  dark: { low: "#333333", high: "#d4d4d4" },
};

export function BlankMapExample() {
  return (
    <div className="h-[min(420px,60vw)] w-full">
      <Map
        blank
        bounds={[
          [-170, -57],
          [180, 78],
        ]}
        interactive={false}
      >
        <UsersByCountry />

        {labels.map((label) => (
          <MapMarker
            key={label.name}
            longitude={label.lng}
            latitude={label.lat}
          >
            <MarkerContent className="cursor-default">
              <div className="bg-background/90 rounded-md border px-2 py-1.5 shadow-sm backdrop-blur-sm">
                <p className="text-muted-foreground text-[10px] leading-none">
                  {label.name}
                </p>
                <p className="text-foreground mt-1 text-sm leading-none font-semibold tabular-nums">
                  {label.users}
                </p>
              </div>
            </MarkerContent>
          </MapMarker>
        ))}
      </Map>
    </div>
  );
}

function UsersByCountry() {
  const { resolvedTheme } = useMap();
  const { low, high } = colors[resolvedTheme];

  return (
    <MapGeoJSON
      data={WORLD_GEOJSON}
      linePaint={false}
      fillPaint={{
        "fill-color": [
          "interpolate",
          ["linear"],
          [
            "coalesce",
            ["get", ["get", "ADM0_A3"], ["literal", usersByCountry]],
            0,
          ],
          0,
          low,
          12400,
          high,
        ],
      }}
    />
  );
}
