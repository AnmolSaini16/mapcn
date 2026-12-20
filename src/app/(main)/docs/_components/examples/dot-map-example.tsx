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
    <div className="h-[min(400px,60vw)] w-full">
      <Map
        blank
        className="mx-auto aspect-3/2 w-auto max-w-full"
        bounds={[
          [-170, -57],
          [170, 84],
        ]}
        interactive={false}
      >
        {land && <MapDots data={land} />}
      </Map>
    </div>
  );
}
