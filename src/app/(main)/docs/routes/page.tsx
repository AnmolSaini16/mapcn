import { DocsLayout, DocsSection, DocsCode } from "../_components/docs";
import { TextLink } from "@/components/text-link";
import { CodeBlock } from "../_components/code-block";
import { ComponentPreview } from "../_components/component-preview";
import { RouteExample } from "../_components/examples/route-example";
import { RouteProgressExample } from "../_components/examples/route-progress-example";
import { OsrmRouteExample } from "../_components/examples/osrm-route-example";
import { getExampleSource } from "../_components/get-example-source";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Routes",
};

const usageCode = `import { Map, MapRoute } from "@/components/ui/map";

<Map center={[-73.98, 40.75]} zoom={11}>
  <MapRoute
    coordinates={[
      [-74.006, 40.7128],
      [-73.9857, 40.7484],
      [-73.9654, 40.7829],
    ]}
    color="#3b82f6"
    width={4}
  />
</Map>`;

export default function RoutesPage() {
  const routeSource = getExampleSource("route-example.tsx");
  const routeProgressSource = getExampleSource("route-progress-example.tsx");
  const osrmRouteSource = getExampleSource("osrm-route-example.tsx");

  return (
    <DocsLayout
      title="Routes"
      description="Draw directions, trails, or any path through a list of points."
      prev={{ title: "Popups", href: "/docs/popups" }}
      next={{ title: "Arcs", href: "/docs/arcs" }}
    >
      <DocsSection>
        <ComponentPreview code={routeSource}>
          <RouteExample />
        </ComponentPreview>
      </DocsSection>

      <DocsSection title="Usage">
        <CodeBlock code={usageCode} />
        <p>
          The line goes straight from point to point. To follow roads, pass it
          coordinates from a routing service, as in{" "}
          <TextLink href="#route-planning">Route Planning</TextLink>.
        </p>
      </DocsSection>

      <DocsSection title="Route Progress">
        <p>
          Pass <DocsCode>progress</DocsCode> (0 to 1) and a{" "}
          <DocsCode>RouteProgress</DocsCode> child paints the covered part of
          the line. <DocsCode>RouteMarker</DocsCode> pins a marker at{" "}
          <DocsCode>&quot;start&quot;</DocsCode>,{" "}
          <DocsCode>&quot;end&quot;</DocsCode>,{" "}
          <DocsCode>&quot;progress&quot;</DocsCode>, or any fraction.
        </p>
        <ComponentPreview code={routeProgressSource}>
          <RouteProgressExample />
        </ComponentPreview>
      </DocsSection>

      <DocsSection title="Route Planning">
        <p>
          Render one <DocsCode>MapRoute</DocsCode> per option and mark the
          selected one <DocsCode>active</DocsCode> to move it on top. Style it
          with the usual <DocsCode>width</DocsCode> and{" "}
          <DocsCode>opacity</DocsCode> props. Click a line or a row to switch.
        </p>
        <ComponentPreview code={osrmRouteSource} height="500px">
          <OsrmRouteExample />
        </ComponentPreview>
      </DocsSection>
    </DocsLayout>
  );
}
