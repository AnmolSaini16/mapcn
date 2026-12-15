import { Metadata } from "next";

import { DocsCode, DocsLayout, DocsSection } from "../_components/docs";
import { TextLink } from "@/components/text-link";
import { CodeBlock } from "../_components/code-block";
import { ComponentPreview } from "../_components/component-preview";
import { BlankMapExample } from "../_components/examples/blank-map-example";
import { CustomStyleExample } from "../_components/examples/custom-style-example";
import { getExampleSource } from "../_components/get-example-source";

const cartoKeyCode = `const carto = "https://basemaps.cartocdn.com/gl";

<Map
  styles={{
    light: \`\${carto}/positron-gl-style/style.json?key=YOUR_KEY\`,
    dark: \`\${carto}/dark-matter-gl-style/style.json?key=YOUR_KEY\`,
  }}
/>`;

export const metadata: Metadata = {
  title: "Basemaps",
};

export default function BasemapsPage() {
  const blankMapSource = getExampleSource("blank-map-example.tsx");
  const customStyleSource = getExampleSource("custom-style-example.tsx");

  return (
    <DocsLayout
      title="Basemaps"
      description="Choose what sits underneath your data, and get it ready for production."
      prev={{ title: "Styling", href: "/docs/styling" }}
      next={{ title: "Using MapLibre", href: "/docs/advanced-usage" }}
    >
      <DocsSection title="Choosing a Basemap">
        <ul>
          <li>
            <strong>Default.</strong> Streets and place names from CARTO, in
            light and dark. Use it when people need to find places, like a store
            locator or a delivery map.
          </li>
          <li>
            <strong>Blank.</strong> An empty canvas. Use it when the data is the
            map, like a choropleth or a dot map.
          </li>
          <li>
            <strong>Custom.</strong> Your own style or another provider. Use it
            to match your brand, or to choose who serves your tiles.
          </li>
        </ul>
      </DocsSection>

      <DocsSection title="Building on Blank">
        <p>
          When the data is the map, start from <DocsCode>blank</DocsCode>. It
          has no streets or place names, so only what you add shows up. Build it
          in three layers, each drawn over the last:
        </p>
        <ol>
          <li>
            <strong>Land.</strong> Draw the countries with{" "}
            <TextLink href="/docs/geojson">MapGeoJSON</TextLink>, or{" "}
            <TextLink href="/docs/dot-map">MapDots</TextLink> for a dotted look.
            Keep it muted.
          </li>
          <li>
            <strong>Data.</strong> Color the countries you care about, or add{" "}
            <TextLink href="/docs/arcs">arcs</TextLink> and{" "}
            <TextLink href="/docs/clusters">clusters</TextLink> on top.
          </li>
          <li>
            <strong>Labels.</strong> Add{" "}
            <TextLink href="/docs/markers">markers</TextLink> to name the few
            places that matter.
          </li>
        </ol>
        <ComponentPreview code={blankMapSource}>
          <BlankMapExample />
        </ComponentPreview>
        <p>
          If you fetch the land yourself, wait for it before adding the layers
          above. Otherwise it loads last and covers them.
        </p>
      </DocsSection>

      <DocsSection title="Custom Styles">
        <p>
          Pass any{" "}
          <TextLink href="https://maplibre.org/maplibre-style-spec/">
            MapLibre-compatible style
          </TextLink>{" "}
          to the <DocsCode>styles</DocsCode> prop, with one for light and one
          for dark. This example uses{" "}
          <TextLink href="https://openfreemap.org">OpenFreeMap</TextLink>, which
          is free and needs no API key.
        </p>
        <ComponentPreview code={customStyleSource}>
          <CustomStyleExample />
        </ComponentPreview>
        <p>Other providers that work well:</p>
        <ul>
          <li>
            <TextLink href="https://www.maptiler.com">MapTiler</TextLink> -
            Beautiful vector tiles with extensive customization options
          </li>
          <li>
            <TextLink href="https://stadiamaps.com">Stadia Maps</TextLink> -
            Fast, reliable tile hosting with multiple styles
          </li>
          <li>
            <TextLink href="https://www.thunderforest.com">
              Thunderforest
            </TextLink>{" "}
            - Specialized maps for outdoors, cycling, and transport
          </li>
        </ul>
      </DocsSection>

      <DocsSection title="Going to Production">
        <p>
          The default basemap works without setup, but it runs on CARTO&apos;s
          servers and follows{" "}
          <TextLink href="https://carto.com/legal/basemap-terms/">
            their terms
          </TextLink>
          . Before you ship:
        </p>
        <ul>
          <li>
            <strong>Check your usage.</strong> Commercial projects get 1 million
            free tile requests a month, and non-commercial projects get 5
            million. Commercial use above that needs a paid plan.
          </li>
          <li>
            <strong>Keep the attribution.</strong> CARTO and OpenStreetMap must
            stay credited on the map.
          </li>
          <li>
            <strong>Add an API key.</strong> Without one, CARTO may add a
            watermark to the tiles.{" "}
            <TextLink href="https://carto.com/basemaps/apikey/">
              Keys are free
            </TextLink>
            , and you can restrict yours to your domain.
          </li>
        </ul>
        <p>Pass the key in the style URLs:</p>
        <CodeBlock code={cartoKeyCode} />
        <p>
          You&apos;re not tied to CARTO. The <DocsCode>styles</DocsCode> prop
          takes any MapLibre style, so you can switch to other tiles at any
          time. <TextLink href="https://openfreemap.org">OpenFreeMap</TextLink>,
          for example, is free with no API key and no request limits. See{" "}
          <TextLink href="#custom-styles">Custom Styles</TextLink>.
        </p>
      </DocsSection>
    </DocsLayout>
  );
}
