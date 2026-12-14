"use client";

import { useEffect, useMemo, useState } from "react";

import { useWorldData, type WorldData } from "@/lib/use-world-data";
import { Map, MapDots, type MapDotsProps, useMap } from "@/registry/map";
import type { Country } from "../data";
import { CountryMarker } from "./country-marker";

interface VisitorGlobeProps {
  countries: Country[];
  selectedCode: string | null;
  onSelect: (code: string) => void;
}

const GLOBE_PROJECTION = { type: "globe" };
const START_CENTER: [number, number] = [14, 18];
const GLOBE_SCALE = 1.08;
const WORLD_SIZE_PX = 512;
const SPIN_DEGREES_PER_SECOND = 5;
const HIGHLIGHT_COLOR = "#3b82f6";
const BASE_COLORS = { light: "#b5b5b5", dark: "#4a4a4a" };

export function VisitorGlobe({
  countries,
  selectedCode,
  onSelect,
}: VisitorGlobeProps) {
  const world = useWorldData();

  return (
    <Map
      blank
      projection={GLOBE_PROJECTION}
      center={START_CENTER}
      zoom={1.5}
      scrollZoom={false}
      doubleClickZoom={false}
      touchZoomRotate={false}
      boxZoom={false}
      keyboard={false}
      dragRotate={false}
      loading={!world}
      className="[&_.maplibregl-marker[style*='opacity:_0;']]:pointer-events-none"
    >
      {world && <WorldDots world={world} selectedCode={selectedCode} />}
      {countries.map((country) => (
        <CountryMarker
          key={country.code}
          country={country}
          selected={country.code === selectedCode}
          onSelect={onSelect}
        />
      ))}
      <GlobeCamera
        focus={countries.find(({ code }) => code === selectedCode)}
      />
    </Map>
  );
}

function WorldDots({
  world,
  selectedCode,
}: {
  world: WorldData;
  selectedCode: string | null;
}) {
  const { resolvedTheme } = useMap();

  const paint = useMemo<MapDotsProps["paint"]>(
    () => ({
      "fill-color": [
        "match",
        ["get", "ISO_A2_EH"],
        selectedCode ?? "",
        HIGHLIGHT_COLOR,
        BASE_COLORS[resolvedTheme],
      ],
    }),
    [selectedCode, resolvedTheme],
  );

  return <MapDots data={world} spacing={1.8} size={0.5} paint={paint} />;
}

function GlobeCamera({ focus }: { focus?: Country }) {
  const { map, isLoaded } = useMap();
  const [hovered, setHovered] = useState(false);
  const lng = focus?.lng;
  const lat = focus?.lat;
  const spinning = isLoaded && !hovered && !focus;

  useEffect(() => {
    if (!map) return;
    const fit = () => {
      const { clientWidth, clientHeight } = map.getContainer();
      const diameter = Math.min(clientWidth, clientHeight) * GLOBE_SCALE;
      const shrink = Math.cos((map.getCenter().lat * Math.PI) / 180);
      map.setZoom(Math.log2((diameter * Math.PI * shrink) / WORLD_SIZE_PX));
    };
    fit();
    map.on("resize", fit);
    return () => {
      map.off("resize", fit);
    };
  }, [map]);

  useEffect(() => {
    if (!map) return;
    if (lng === undefined || lat === undefined) {
      const center: [number, number] = [map.getCenter().lng, START_CENTER[1]];
      map.easeTo({ center, duration: 1000 });
      return;
    }
    const center: [number, number] = [lng, lat];
    const recenter = () => map.jumpTo({ center });
    map.easeTo({ center, duration: 1000 });
    map.on("resize", recenter);
    return () => {
      map.off("resize", recenter);
    };
  }, [map, lng, lat]);

  useEffect(() => {
    if (!map) return;
    const container = map.getCanvasContainer();
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const { left, top } = container.getBoundingClientRect();
      const x = event.clientX - left;
      const y = event.clientY - top;
      const nearest = map.project(map.unproject([x, y]));
      const onGlobe = Math.hypot(nearest.x - x, nearest.y - y) < 1;
      const onMarker =
        (event.target as Element).closest(".maplibregl-marker") !== null;
      setHovered(onGlobe || onMarker);
    };
    const leave = () => setHovered(false);
    container.addEventListener("pointermove", move);
    container.addEventListener("pointerleave", leave);
    return () => {
      container.removeEventListener("pointermove", move);
      container.removeEventListener("pointerleave", leave);
    };
  }, [map]);

  useEffect(() => {
    if (!map || !spinning) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let previous = performance.now();
    let frame = requestAnimationFrame(function spin(now) {
      if (!map.isMoving()) {
        const center = map.getCenter();
        const degrees = ((now - previous) / 1000) * SPIN_DEGREES_PER_SECOND;
        map.jumpTo({ center: [center.lng - degrees, center.lat] });
      }
      previous = now;
      frame = requestAnimationFrame(spin);
    });
    return () => cancelAnimationFrame(frame);
  }, [map, spinning]);

  return null;
}
