import { DocsLayout, DocsSection, DocsCode } from "../_components/docs";
import { TextLink } from "@/components/text-link";
import { CodeBlock } from "../_components/code-block";
import { ComponentPreview } from "../_components/component-preview";
import { GeoJSONExample } from "../_components/examples/geojson-example";
import { MapOverlayExample } from "../_components/examples/map-overlay-example";
import { getExampleSource } from "../_components/get-example-source";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "GeoJSON",
};

const usageCode = `import { Map, MapGeoJSON } from "@/components/ui/map";

<Map blank>
  <MapGeoJSON data="/regions.geojson" />
</Map>`;

export default function GeoJSONPage() {
  const geojsonSource = getExampleSource("geojson-example.tsx");
  const overlaySource = getExampleSource("map-overlay-example.tsx");

  return (
    <DocsLayout
      title="GeoJSON"
      description="Draw countries, regions, and zones from GeoJSON data."
      prev={{ title: "Arcs", href: "/docs/arcs" }}
      next={{ title: "Dot Map", href: "/docs/dot-map" }}
    >
      <DocsSection>
        <ComponentPreview code={geojsonSource} height="min(400px, 60vw)">
          <GeoJSONExample />
        </ComponentPreview>
      </DocsSection>

      <DocsSection title="Usage">
        <CodeBlock code={usageCode} />
        <p>
          Shapes match your theme by default. Restyle them with{" "}
          <DocsCode>fillPaint</DocsCode> and <DocsCode>linePaint</DocsCode>, or
          pass <DocsCode>false</DocsCode> to hide either one. To color areas by
          value, use a{" "}
          <TextLink href="https://maplibre.org/maplibre-style-spec/expressions/">
            MapLibre expression
          </TextLink>
          .
        </p>
      </DocsSection>

      <DocsSection title="Overlay on a Map">
        <p>
          Leave out <DocsCode>blank</DocsCode> to draw shapes over the street
          map, such as a highlighted area or a delivery zone.
        </p>
        <ComponentPreview code={overlaySource}>
          <MapOverlayExample />
        </ComponentPreview>
      </DocsSection>
    </DocsLayout>
  );
}
