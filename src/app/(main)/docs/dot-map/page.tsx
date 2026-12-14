import { DocsLayout, DocsSection, DocsCode } from "../_components/docs";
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

export default function DotMapPage() {
  const dotMapSource = getExampleSource("dot-map-example.tsx");
  const highlightSource = getExampleSource("dot-map-highlight-example.tsx");
  const globeSource = getExampleSource("dot-map-globe-example.tsx");

  return (
    <DocsLayout
      title="Dot Map"
      description="Fill GeoJSON polygons with a grid of dots."
      prev={{ title: "GeoJSON", href: "/docs/geojson" }}
      next={{ title: "Clusters", href: "/docs/clusters" }}
    >
      <DocsSection>
        <p>
          <DocsCode>MapDots</DocsCode> takes a GeoJSON{" "}
          <DocsCode>FeatureCollection</DocsCode> of polygons and draws them as
          evenly spaced dots. Drop it inside a <DocsCode>blank</DocsCode>{" "}
          <DocsCode>Map</DocsCode>, and set <DocsCode>spacing</DocsCode> and{" "}
          <DocsCode>size</DocsCode> to change the density and dot size.
        </p>
        <ComponentPreview code={dotMapSource} height="min(420px, 60vw)">
          <DotMapExample />
        </ComponentPreview>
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
        <ComponentPreview code={highlightSource} height="min(420px, 60vw)">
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
