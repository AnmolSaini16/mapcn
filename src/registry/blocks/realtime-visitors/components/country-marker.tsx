"use client";

import { cn } from "@/lib/utils";
import { MapMarker, MarkerContent, MarkerLabel } from "@/registry/map";
import { type Country, getAvatarUrl } from "../data";

interface CountryMarkerProps {
  country: Country;
  selected: boolean;
  onSelect: (code: string) => void;
}

export function CountryMarker({
  country: { code, name, lng, lat, visitors, label },
  selected,
  onSelect,
}: CountryMarkerProps) {
  return (
    <MapMarker
      longitude={lng}
      latitude={lat}
      opacityWhenCovered={0}
      subpixelPositioning
      onClick={() => onSelect(code)}
    >
      <MarkerContent>
        <div
          className={cn(
            "bg-muted ring-card size-8 overflow-hidden rounded-full ring-2 transition-shadow",
            selected && "ring-blue-500",
          )}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={getAvatarUrl(code)}
            alt=""
            draggable={false}
            className="size-full object-cover"
          />
        </div>
        <MarkerLabel
          position={label}
          className="bg-popover text-popover-foreground rounded-full border px-2 py-0.5 text-[11px]"
        >
          {name}
          <span className="text-muted-foreground ml-1.5 tabular-nums">
            {visitors}
          </span>
        </MarkerLabel>
      </MarkerContent>
    </MapMarker>
  );
}
