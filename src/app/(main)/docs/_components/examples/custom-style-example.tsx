"use client";

import { useState, useEffect, useRef } from "react";
import { Map, type MapRef } from "@/registry/map";
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";

const styles = {
  default: undefined,
  openstreetmap: "https://tiles.openfreemap.org/styles/bright",
  openstreetmap3d: "https://tiles.openfreemap.org/styles/liberty",
};

type StyleKey = keyof typeof styles;

export function CustomStyleExample() {
  const mapRef = useRef<MapRef>(null);
  const [style, setStyle] = useState<StyleKey>("default");
  const selectedStyle = styles[style];
  const is3D = style === "openstreetmap3d";

  useEffect(() => {
    mapRef.current?.easeTo({ pitch: is3D ? 60 : 0, duration: 500 });
  }, [is3D]);

  return (
    <div className="relative h-[400px] w-full">
      <Map
        ref={mapRef}
        center={[-0.1276, 51.5074]}
        zoom={15}
        styles={
          selectedStyle
            ? { light: selectedStyle, dark: selectedStyle }
            : undefined
        }
      />
      <div className="absolute top-2 right-2 z-10">
        <NativeSelect
          size="sm"
          aria-label="Map style"
          value={style}
          onChange={(e) => setStyle(e.target.value as StyleKey)}
          className="bg-background dark:bg-background dark:hover:bg-background"
        >
          <NativeSelectOption value="default">
            Default (Carto)
          </NativeSelectOption>
          <NativeSelectOption value="openstreetmap">
            OpenStreetMap
          </NativeSelectOption>
          <NativeSelectOption value="openstreetmap3d">
            OpenStreetMap 3D
          </NativeSelectOption>
        </NativeSelect>
      </div>
    </div>
  );
}
