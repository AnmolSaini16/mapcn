import {
  DocsLayout,
  DocsSection,
  DocsCode,
  DocsNote,
} from "../_components/docs";
import { TextLink } from "@/components/text-link";
import { CodeBlock } from "../_components/code-block";
import { ComponentPreview } from "../_components/component-preview";
import { MarkersExample } from "../_components/examples/markers-example";
import { PopupExample } from "../_components/examples/popup-example";
import { DraggableMarkerExample } from "../_components/examples/draggable-marker-example";
import { getExampleSource } from "../_components/get-example-source";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Markers",
};

const usageCode = `import {
  Map,
  MapMarker,
  MarkerContent,
  MarkerPopup,
  MarkerTooltip,
} from "@/components/ui/map";

<Map>
  <MapMarker longitude={-73.9857} latitude={40.7484}>
    <MarkerContent />
    <MarkerTooltip>Empire State Building</MarkerTooltip>
    <MarkerPopup>Opened in 1931</MarkerPopup>
  </MapMarker>
</Map>`;

export default function MarkersPage() {
  const markersSource = getExampleSource("markers-example.tsx");
  const popupSource = getExampleSource("popup-example.tsx");
  const draggableMarkerSource = getExampleSource(
    "draggable-marker-example.tsx",
  );

  return (
    <DocsLayout
      title="Markers"
      description="Pin anything to a location, with popups and tooltips."
      prev={{ title: "Controls", href: "/docs/controls" }}
      next={{ title: "Popups", href: "/docs/popups" }}
    >
      <DocsSection>
        <ComponentPreview code={markersSource}>
          <MarkersExample />
        </ComponentPreview>
      </DocsSection>

      <DocsSection title="Usage">
        <CodeBlock code={usageCode} />
        <p>
          <DocsCode>MarkerContent</DocsCode> is a dot by default. Pass children
          to use your own marker.
        </p>
      </DocsSection>

      <DocsNote>
        <strong>Performance tip:</strong> <DocsCode>MapMarker</DocsCode> works
        best for up to a few hundred markers. For larger datasets, use{" "}
        <TextLink href="/docs/advanced-usage#example-markers-via-layers">
          map layers
        </TextLink>{" "}
        instead.
      </DocsNote>

      <DocsSection title="Rich Popups">
        <p>
          Build complex popups with images, ratings, and action buttons using
          shadcn/ui components.
        </p>
        <ComponentPreview code={popupSource} height="500px">
          <PopupExample />
        </ComponentPreview>
      </DocsSection>

      <DocsSection title="Draggable Marker">
        <p>
          Create draggable markers that users can move around the map. Click the
          marker to see its current coordinates in a popup.
        </p>
        <ComponentPreview code={draggableMarkerSource}>
          <DraggableMarkerExample />
        </ComponentPreview>
      </DocsSection>
    </DocsLayout>
  );
}
