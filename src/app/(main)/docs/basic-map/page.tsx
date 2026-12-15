import { DocsLayout, DocsSection, DocsCode } from "../_components/docs";
import { TextLink } from "@/components/text-link";
import { ComponentPreview } from "../_components/component-preview";
import { BasicMapExample } from "../_components/examples/basic-map-example";
import { ControlledMapExample } from "../_components/examples/controlled-map-example";
import { getExampleSource } from "../_components/get-example-source";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Map",
};

export default function BasicMapPage() {
  const basicMapSource = getExampleSource("basic-map-example.tsx");
  const controlledMapSource = getExampleSource("controlled-map-example.tsx");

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

      <DocsSection title="Basemap">
        <p>
          The map uses CARTO&apos;s free street tiles by default. Add{" "}
          <DocsCode>blank</DocsCode> for an empty canvas, or pass your own{" "}
          <DocsCode>styles</DocsCode>. See{" "}
          <TextLink href="/docs/basemaps">Basemaps</TextLink> for how to choose.
        </p>
      </DocsSection>
    </DocsLayout>
  );
}
