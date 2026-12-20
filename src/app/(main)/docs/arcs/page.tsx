import { DocsLayout, DocsSection, DocsCode } from "../_components/docs";
import { TextLink } from "@/components/text-link";
import { CodeBlock } from "../_components/code-block";
import { ComponentPreview } from "../_components/component-preview";
import { ArcExample } from "../_components/examples/arc-example";
import { InteractiveArcExample } from "../_components/examples/interactive-arc-example";
import { getExampleSource } from "../_components/get-example-source";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Arcs",
};

const usageCode = `import { Map, MapArc } from "@/components/ui/map";

<Map>
  <MapArc
    data={[
      {
        id: "london-tokyo",
        from: [-0.1276, 51.5074],
        to: [139.6917, 35.6895],
      },
    ]}
  />
</Map>`;

export default function ArcsPage() {
  const arcSource = getExampleSource("arc-example.tsx");
  const interactiveArcSource = getExampleSource("interactive-arc-example.tsx");

  return (
    <DocsLayout
      title="Arcs"
      description="Curved lines between two places, for flights, shipping, or any connection."
      prev={{ title: "Routes", href: "/docs/routes" }}
      next={{ title: "GeoJSON", href: "/docs/geojson" }}
    >
      <DocsSection>
        <ComponentPreview code={arcSource}>
          <ArcExample />
        </ComponentPreview>
      </DocsSection>

      <DocsSection title="Usage">
        <CodeBlock code={usageCode} />
        <p>
          Each arc needs a unique <DocsCode>id</DocsCode>. See the{" "}
          <TextLink href="/docs/api-reference#maparc">API Reference</TextLink>{" "}
          for curvature, styling, and all other props.
        </p>
      </DocsSection>

      <DocsSection title="Interactive Arcs">
        <p>
          Combine <DocsCode>hoverPaint</DocsCode> with{" "}
          <DocsCode>onHover</DocsCode> to highlight an arc and surface details
          in a <DocsCode>MapPopup</DocsCode>. Use a{" "}
          <TextLink href="https://maplibre.org/maplibre-style-spec/expressions/#match">
            match expression
          </TextLink>{" "}
          on <DocsCode>line-color</DocsCode> to style arcs by category. Here,
          air and sea lanes are styled differently.
        </p>
        <ComponentPreview code={interactiveArcSource}>
          <InteractiveArcExample />
        </ComponentPreview>
      </DocsSection>
    </DocsLayout>
  );
}
