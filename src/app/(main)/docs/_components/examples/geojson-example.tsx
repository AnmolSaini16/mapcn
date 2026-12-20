import { Map, MapGeoJSON } from "@/registry/map";
import { WORLD_GEOJSON } from "@/lib/use-world-data";

export function GeoJSONExample() {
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
        <MapGeoJSON data={WORLD_GEOJSON} linePaint={false} />
      </Map>
    </div>
  );
}
