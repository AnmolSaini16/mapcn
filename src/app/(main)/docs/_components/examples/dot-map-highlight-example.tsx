"use client";

import { useMemo } from "react";

import { Map, MapDots, useMap } from "@/registry/map";
import { useWorldData, type WorldData } from "@/lib/use-world-data";

const colors = {
  light: { highlight: "#171717", base: "#b5b5b5" },
  dark: { highlight: "#d4d4d4", base: "#363636" },
};

export function DotMapHighlightExample() {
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
        {land && <HighlightedDots data={land} />}
      </Map>
    </div>
  );
}

function HighlightedDots({ data }: { data: WorldData }) {
  const { resolvedTheme } = useMap();
  const { highlight, base } = colors[resolvedTheme];

  return (
    <MapDots
      data={data}
      paint={{
        "fill-color": [
          "match",
          ["get", "ISO_A2_EH"],
          ["US", "BR", "IN", "AU", "GB", "FR"],
          highlight,
          base,
        ],
      }}
    />
  );
}
