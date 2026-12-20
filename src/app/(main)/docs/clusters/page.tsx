import { DocsLayout, DocsSection, DocsCode } from "../_components/docs";
import { CodeBlock } from "../_components/code-block";
import { ComponentPreview } from "../_components/component-preview";
import ClusterExample from "../_components/examples/cluster-example";
import { getExampleSource } from "../_components/get-example-source";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Clusters",
};

const usageCode = `import { Map, MapClusterLayer } from "@/components/ui/map";

<Map>
  <MapClusterLayer
    data="/earthquakes.geojson"
    onPointClick={(feature, coordinates) => {
      console.log(feature.properties, coordinates);
    }}
  />
</Map>`;

export default function ClustersPage() {
  const clusterSource = getExampleSource("cluster-example.tsx");

  return (
    <DocsLayout
      title="Clusters"
      description="Group thousands of nearby points into counts that split as you zoom in."
      prev={{ title: "Dot Map", href: "/docs/dot-map" }}
      next={{ title: "Styling", href: "/docs/styling" }}
    >
      <DocsSection>
        <ComponentPreview code={clusterSource}>
          <ClusterExample />
        </ComponentPreview>
      </DocsSection>

      <DocsSection title="Usage">
        <CodeBlock code={usageCode} />
        <p>
          Clicking a cluster zooms into it. Use{" "}
          <DocsCode>onPointClick</DocsCode> for single points, such as opening a
          popup.
        </p>
      </DocsSection>
    </DocsLayout>
  );
}
