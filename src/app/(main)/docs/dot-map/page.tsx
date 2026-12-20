import { DocsLayout, DocsSection, DocsCode } from "../_components/docs";
import { CodeBlock } from "../_components/code-block";
import { ComponentPreview } from "../_components/component-preview";
import { DotMapExample } from "../_components/examples/dot-map-example";
import { DotMapGlobeExample } from "../_components/examples/dot-map-globe-example";
import { DotMapHighlightExample } from "../_components/examples/dot-map-highlight-example";
import { getExampleSource } from "../_components/get-example-source";
import { TextLink } from "@/components/text-link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dot Map",
};

const usageCode = `import { Map, MapDots } from "@/components/ui/map";

<Map blank>
  <MapDots data={countries} spacing={2} size={0.5} />
</Map>`;

export default function DotMapPage() {
  const dotMapSource = getExampleSource("dot-map-example.tsx");
  const highlightSource = getExampleSource("dot-map-highlight-example.tsx");
  const globeSource = getExampleSource("dot-map-globe-example.tsx");

  return (
    <DocsLayout
      title="Dot Map"
      description="A world map, or any set of shapes, drawn as a grid of dots."
      prev={{ title: "GeoJSON", href: "/docs/geojson" }}
      next={{ title: "Clusters", href: "/docs/clusters" }}
    >
      <DocsSection>
        <ComponentPreview code={dotMapSource} height="min(400px, 60vw)">
          <DotMapExample />
        </ComponentPreview>
      </DocsSection>

      <DocsSection title="Usage">
        <CodeBlock code={usageCode} />
        <p>
          Dots match your theme by default. Recolor them with{" "}
          <DocsCode>paint</DocsCode>. <DocsCode>spacing</DocsCode> is the
          distance between dots in degrees, so a lower value gives more dots.{" "}
          <DocsCode>size</DocsCode> is how big each dot is, from 0 to 1, where 1
          makes them touch.
        </p>
      </DocsSection>

      <DocsSection title="Highlight Countries">
        <p>
          Each dot keeps its feature&apos;s properties. Use a{" "}
          <TextLink href="https://maplibre.org/maplibre-style-spec/expressions/#match">
            match expression
          </TextLink>{" "}
          in <DocsCode>paint</DocsCode> to pick out countries. Small countries
          can fall between dots, so use{" "}
          <TextLink href="/docs/geojson">MapGeoJSON</TextLink> when every
          country needs to show.
        </p>
        <ComponentPreview code={highlightSource} height="min(400px, 60vw)">
          <DotMapHighlightExample />
        </ComponentPreview>
      </DocsSection>

      <DocsSection title="Globe">
        <p>
          Set <DocsCode>projection</DocsCode> on the <DocsCode>Map</DocsCode> to
          a globe and the dots wrap around the sphere. Markers, arcs and other
          layers work alongside it.
        </p>
        <ComponentPreview code={globeSource}>
          <DotMapGlobeExample />
        </ComponentPreview>
      </DocsSection>
    </DocsLayout>
  );
}
