"use client";

import { useMemo } from "react";
import { useTheme } from "next-themes";

import { Map, MapDots } from "@/registry/map";
import { useWorldData } from "@/lib/use-world-data";

const colors = {
  light: { highlight: "#171717", base: "#b5b5b5" },
  dark: { highlight: "#d4d4d4", base: "#363636" },
};

export function DotMapHighlightExample() {
  const { resolvedTheme } = useTheme();
  const { highlight, base } =
    colors[resolvedTheme === "dark" ? "dark" : "light"];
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
        {land && (
          <MapDots
            data={land}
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
        )}
      </Map>
    </div>
  );
}
