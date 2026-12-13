"use client";

import { useMemo } from "react";

import { Map, MapDots } from "@/registry/map";
import { useWorldData } from "@/lib/use-world-data";

export function DotMapExample() {
  const world = useWorldData();
  const land = useMemo(
    () =>
      world && {
        ...world,
        features: world.features.filter(
          (feature) => feature.properties.NAME_LONG !== "Antarctica",
        ),
      },
    [world],
  );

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
        {land && <MapDots data={land} />}
      </Map>
    </div>
  );
}
