import { Metadata } from "next";

import { DocsCode, DocsLayout, DocsSection } from "../_components/docs";
import { TextLink } from "@/components/text-link";
import { CodeBlock } from "../_components/code-block";
import { ComponentPreview } from "../_components/component-preview";
import { StylingExample } from "../_components/examples/styling-example";
import { getExampleSource } from "../_components/get-example-source";

const markerCode = `<MapMarker longitude={-74.006} latitude={40.7128}>
  <MarkerContent>
    <div className="bg-primary size-3 rounded-full" />
  </MarkerContent>
  <MarkerPopup>
    <p className="text-foreground font-medium">City Hall</p>
    <p className="text-muted-foreground text-xs">Stop 1 of 3</p>
  </MarkerPopup>
</MapMarker>`;

const themedLayerCode = `function DeliveryZone() {
  const { resolvedTheme } = useMap();
  const color = resolvedTheme === "dark" ? "#fafafa" : "#171717";

  return (
    <MapGeoJSON
      data={zone}
      fillPaint={{ "fill-color": color, "fill-opacity": 0.08 }}
      linePaint={{ "line-color": color }}
    />
  );
}`;

const globalsCode = `.maplibregl-popup-content {
  @apply bg-transparent! shadow-none! p-0! rounded-none!;
}
.maplibregl-ctrl-attrib {
  @apply bg-background! text-muted-foreground! border-border! rounded-md! border! shadow-sm!;
}`;

export const metadata: Metadata = {
  title: "Styling",
};

export default function StylingPage() {
  const stylingSource = getExampleSource("styling-example.tsx");

  return (
    <DocsLayout
      title="Styling"
      description="Make the map match your app, in light and dark."
      prev={{ title: "Clusters", href: "/docs/clusters" }}
      next={{ title: "Basemaps", href: "/docs/basemaps" }}
    >
      <DocsSection>
        <p>
          Everything on a map is one of two kinds, and each takes its colors
          differently:
        </p>
        <ul>
          <li>
            <strong>Markers, popups and controls</strong> are React components.
            Style them with your theme classes, like any other component.
          </li>
          <li>
            <strong>Routes, arcs, GeoJSON shapes, dot maps and clusters</strong>{" "}
            are drawn on a canvas. They need real color values, one for light
            and one for dark.
          </li>
        </ul>
      </DocsSection>

      <DocsSection title="Markers, Popups and Controls">
        <p>
          These are normal React components, so you style them like the rest of
          your app. Theme classes like <DocsCode>bg-muted</DocsCode> and{" "}
          <DocsCode>text-foreground</DocsCode> work as usual, and switch with
          light and dark on their own.
        </p>
        <CodeBlock code={markerCode} />
      </DocsSection>

      <DocsSection title="Routes, Arcs, Shapes and Dots">
        <p>
          These are drawn with WebGL, so classes and{" "}
          <DocsCode>var(--primary)</DocsCode> don&apos;t reach them. Pass plain
          colors like <DocsCode>#171717</DocsCode> through their props:
        </p>
        <ul>
          <li>
            <TextLink href="/docs/routes">Routes</TextLink>:{" "}
            <DocsCode>color</DocsCode> on <DocsCode>MapRoute</DocsCode> and{" "}
            <DocsCode>RouteProgress</DocsCode>
          </li>
          <li>
            <TextLink href="/docs/arcs">Arcs</TextLink>:{" "}
            <DocsCode>paint</DocsCode> and <DocsCode>hoverPaint</DocsCode>
          </li>
          <li>
            <TextLink href="/docs/geojson">GeoJSON shapes</TextLink>:{" "}
            <DocsCode>fillPaint</DocsCode> and <DocsCode>linePaint</DocsCode>
          </li>
          <li>
            <TextLink href="/docs/dot-map">Dot maps</TextLink>:{" "}
            <DocsCode>paint</DocsCode>
          </li>
          <li>
            <TextLink href="/docs/clusters">Clusters</TextLink>:{" "}
            <DocsCode>clusterColors</DocsCode> and{" "}
            <DocsCode>pointColor</DocsCode>
          </li>
        </ul>
        <p>
          Paint props also take{" "}
          <TextLink href="https://maplibre.org/maplibre-style-spec/expressions/">
            expressions
          </TextLink>{" "}
          to color each feature by its data.
        </p>
        <p>
          For a color per theme, read <DocsCode>resolvedTheme</DocsCode> from{" "}
          <DocsCode>useMap</DocsCode> inside <DocsCode>Map</DocsCode>:
        </p>
        <CodeBlock code={themedLayerCode} />
        <p>
          Switch the site theme to see both change: the store card through theme
          classes, the delivery zone through <DocsCode>resolvedTheme</DocsCode>.
        </p>
        <ComponentPreview code={stylingSource}>
          <StylingExample />
        </ComponentPreview>
      </DocsSection>

      <DocsSection title="The Basemap">
        <p>
          The street tiles switch between light and dark with your app. The map
          reads a <DocsCode>dark</DocsCode> or <DocsCode>light</DocsCode> class
          or <DocsCode>data-theme</DocsCode> on{" "}
          <DocsCode>&lt;html&gt;</DocsCode>, so next-themes works as is. Pass{" "}
          <DocsCode>theme</DocsCode> only to force one. To use other tiles, see{" "}
          <TextLink href="/docs/basemaps">Basemaps</TextLink>.
        </p>
      </DocsSection>

      <DocsSection title="MapLibre's Own UI">
        <p>
          MapLibre renders the attribution badge and the popup wrapper itself,
          with its own default styles. The install adds these overrides to your
          global CSS so both follow your theme. Edit them there:
        </p>
        <CodeBlock code={globalsCode} language="css" />
        <p>
          Everything else MapLibre renders has a{" "}
          <DocsCode>.maplibregl-*</DocsCode> class. To override more, find the
          class in{" "}
          <TextLink href="https://github.com/maplibre/maplibre-gl-js/blob/main/src/css/maplibre-gl.css">
            MapLibre&apos;s stylesheet
          </TextLink>{" "}
          and add a rule next to these.
        </p>
      </DocsSection>

      <DocsSection title="Going Further">
        <p>
          <DocsCode>map.tsx</DocsCode> lives in your project, so it&apos;s yours
          to change. It comes with sensible defaults that fit right into your
          app, but nothing is locked in. The marker dot, the loader and the
          control buttons are plain Tailwind, so restyle them, swap them out or
          build on them like any other component.
        </p>
      </DocsSection>
    </DocsLayout>
  );
}
