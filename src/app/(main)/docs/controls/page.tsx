import { DocsLayout, DocsSection, DocsCode } from "../_components/docs";
import { CodeBlock } from "../_components/code-block";
import { ComponentPreview } from "../_components/component-preview";
import { MapControlsExample } from "../_components/examples/map-controls-example";
import { getExampleSource } from "../_components/get-example-source";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Controls",
};

const usageCode = `import { Map, MapControls } from "@/components/ui/map";

<Map>
  <MapControls position="top-right" showCompass />
</Map>`;

export default function ControlsPage() {
  const controlsSource = getExampleSource("map-controls-example.tsx");

  return (
    <DocsLayout
      title="Controls"
      description="Buttons for zoom, compass, location, and fullscreen."
      prev={{ title: "Map", href: "/docs/basic-map" }}
      next={{ title: "Markers", href: "/docs/markers" }}
    >
      <DocsSection>
        <ComponentPreview code={controlsSource}>
          <MapControlsExample />
        </ComponentPreview>
      </DocsSection>

      <DocsSection title="Usage">
        <CodeBlock code={usageCode} />
        <p>
          Zoom buttons show by default. Add <DocsCode>showCompass</DocsCode>,{" "}
          <DocsCode>showLocate</DocsCode>, or{" "}
          <DocsCode>showFullscreen</DocsCode> for the rest.
        </p>
      </DocsSection>
    </DocsLayout>
  );
}
