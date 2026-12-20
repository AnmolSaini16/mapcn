import { DocsLayout, DocsSection, DocsCode } from "../_components/docs";
import { TextLink } from "@/components/text-link";
import { CodeBlock } from "../_components/code-block";
import { ComponentPreview } from "../_components/component-preview";
import { PopupClickExample } from "../_components/examples/popup-click-example";
import { StandalonePopupExample } from "../_components/examples/standalone-popup-example";
import { getExampleSource } from "../_components/get-example-source";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Popups",
};

const usageCode = `import { Map, MapPopup } from "@/components/ui/map";

<Map>
  {open && (
    <MapPopup
      longitude={-74.006}
      latitude={40.7128}
      onClose={() => setOpen(false)}
    >
      New York City
    </MapPopup>
  )}
</Map>`;

export default function PopupsPage() {
  const popupSource = getExampleSource("standalone-popup-example.tsx");
  const popupClickSource = getExampleSource("popup-click-example.tsx");

  return (
    <DocsLayout
      title="Standalone Popups"
      description="Popups you can open anywhere on the map, without a marker."
      prev={{ title: "Markers", href: "/docs/markers" }}
      next={{ title: "Routes", href: "/docs/routes" }}
    >
      <DocsSection>
        <ComponentPreview code={popupSource}>
          <StandalonePopupExample />
        </ComponentPreview>
      </DocsSection>

      <DocsSection title="Usage">
        <CodeBlock code={usageCode} />
        <p>
          Render <DocsCode>MapPopup</DocsCode> to show the popup. Clicking the
          map closes it, so use <DocsCode>onClose</DocsCode> to keep your state
          in sync. For a popup on a marker, use{" "}
          <TextLink href="/docs/markers">MarkerPopup</TextLink> instead.
        </p>
      </DocsSection>

      <DocsSection title="Open on Click">
        <p>
          Get the map from{" "}
          <TextLink href="/docs/api-reference#usemap">useMap</TextLink>, listen
          for clicks, and open a popup right where the user clicked. Try it
          anywhere on the map.
        </p>
        <ComponentPreview code={popupClickSource}>
          <PopupClickExample />
        </ComponentPreview>
        <p>
          To open a popup from a list instead, see the{" "}
          <TextLink href="/blocks/store-locator">Store Locator</TextLink> block.
        </p>
      </DocsSection>
    </DocsLayout>
  );
}
