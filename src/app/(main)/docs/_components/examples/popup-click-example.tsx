"use client";

import { useEffect, useState } from "react";
import type { MapMouseEvent } from "maplibre-gl";
import { Map, MapPopup, useMap } from "@/registry/map";
import { Button } from "@/components/ui/button";

function ClickPopup() {
  const { map } = useMap();
  const [location, setLocation] = useState<{ lng: number; lat: number } | null>(
    { lng: -122.4194, lat: 37.7749 },
  );
  const [copyLabel, setCopyLabel] = useState("Copy");

  useEffect(() => {
    if (!map) return;

    const handleClick = (event: MapMouseEvent) => {
      setLocation({ lng: event.lngLat.lng, lat: event.lngLat.lat });
      setCopyLabel("Copy");
    };

    map.on("click", handleClick);
    return () => {
      map.off("click", handleClick);
    };
  }, [map]);

  if (!location) return null;

  const latitude = location.lat.toFixed(4);
  const longitude = location.lng.toFixed(4);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`${latitude}, ${longitude}`);
      setCopyLabel("Copied");
    } catch {
      setCopyLabel("Failed");
    }
  };

  return (
    <MapPopup
      longitude={location.lng}
      latitude={location.lat}
      closeOnClick={false}
      focusAfterOpen={false}
      className="w-48"
    >
      <dl className="space-y-1.5 text-xs">
        <div className="flex justify-between">
          <dt className="text-muted-foreground">Latitude</dt>
          <dd className="font-medium tabular-nums">{latitude}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-muted-foreground">Longitude</dt>
          <dd className="font-medium tabular-nums">{longitude}</dd>
        </div>
      </dl>
      <div className="mt-3 flex gap-2">
        <Button
          size="xs"
          variant="outline"
          className="flex-1"
          onClick={() => setLocation(null)}
        >
          Close
        </Button>
        <Button size="xs" className="flex-1" onClick={handleCopy}>
          {copyLabel}
        </Button>
      </div>
    </MapPopup>
  );
}

export function PopupClickExample() {
  return (
    <div className="h-[400px] w-full">
      <Map center={[-122.4194, 37.7749]} zoom={12}>
        <ClickPopup />
      </Map>
    </div>
  );
}
