import { DocsLayout, DocsSection, DocsCode } from "../_components/docs";
import { TextLink } from "@/components/text-link";
import { ComponentPreview } from "../_components/component-preview";
import { BasicMapExample } from "../_components/examples/basic-map-example";
import { ControlledMapExample } from "../_components/examples/controlled-map-example";
import { CustomStyleExample } from "../_components/examples/custom-style-example";
import { BlankMapExample } from "../_components/examples/blank-map-example";
import { getExampleSource } from "../_components/get-example-source";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Map",
};

export default function BasicMapPage() {
  const basicMapSource = getExampleSource("basic-map-example.tsx");
  const controlledMapSource = getExampleSource("controlled-map-example.tsx");
  const customStyleSource = getExampleSource("custom-style-example.tsx");
  const blankMapSource = getExampleSource("blank-map-example.tsx");

  return (
    <DocsLayout
      title="Map"
      description="The simplest way to add an interactive map to your application."
      prev={{ title: "API Reference", href: "/docs/api-reference" }}
      next={{ title: "Controls", href: "/docs/controls" }}
    >
      <DocsSection title="Basic Usage">
        <p>
          The <DocsCode>Map</DocsCode> component handles MapLibre GL setup,
          theming, and provides context for child components.
        </p>
        <ComponentPreview code={basicMapSource}>
          <BasicMapExample />
        </ComponentPreview>
      </DocsSection>

      <DocsSection title="Controlled Mode">
        <p>
          Use the <DocsCode>viewport</DocsCode> and{" "}
          <DocsCode>onViewportChange</DocsCode> props to control the map&apos;s
          viewport externally. This is useful when you need to sync the map
          state with your application or respond to viewport changes.
        </p>
        <ComponentPreview code={controlledMapSource}>
          <ControlledMapExample />
        </ComponentPreview>
      </DocsSection>

      <DocsSection title="Blank Basemap">
        <p>
          Keep the default basemap when people need streets and place names. Add{" "}
          <DocsCode>blank</DocsCode> when the data is the map, like a choropleth
          or a dot map.
        </p>
        <p>
          <DocsCode>blank</DocsCode> is an empty, transparent canvas, so it
          shows nothing until you add layers. Here,{" "}
          <TextLink href="/docs/geojson">MapGeoJSON</TextLink> draws the
          countries. For dots instead, see{" "}
          <TextLink href="/docs/dot-map">Dot Map</TextLink>.
        </p>
        <ComponentPreview code={blankMapSource}>
          <BlankMapExample />
        </ComponentPreview>
      </DocsSection>

      <DocsSection title="Custom Styles">
        <p>
          Use the <DocsCode>styles</DocsCode> prop to provide custom map styles.
          This example uses free vector tiles from{" "}
          <TextLink href="https://openfreemap.org">OpenFreeMap</TextLink>, an
          open-source project, the data comes from OpenStreetMap.
        </p>
        <ComponentPreview code={customStyleSource}>
          <CustomStyleExample />
        </ComponentPreview>
      </DocsSection>
    </DocsLayout>
  );
}
