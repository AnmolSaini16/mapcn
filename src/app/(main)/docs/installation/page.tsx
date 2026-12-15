import {
  DocsCode,
  DocsLayout,
  DocsNote,
  DocsSection,
} from "../_components/docs";
import { TextLink } from "@/components/text-link";
import { AgentPrompt } from "../_components/agent-prompt";
import { CodeBlock } from "../_components/code-block";
import { InstallCommand } from "../_components/install-command";
import { Metadata } from "next";
import { Card } from "@/components/ui/card";
import { Map, MapControls } from "@/registry/map";

const usageCode = `import { Map, MapControls } from "@/components/ui/map";
import { Card } from "@/components/ui/card";

export function MyMap() {
  return (
    <Card className="h-[320px] p-0 overflow-hidden">
      <Map center={[-74.006, 40.7128]} zoom={11}>
        <MapControls />
      </Map>
    </Card>
  );
}`;

export const metadata: Metadata = {
  title: "Installation",
};

export default function InstallationPage() {
  return (
    <DocsLayout
      title="Installation"
      description="How to install and set up mapcn in your project."
      prev={{ title: "Introduction", href: "/docs" }}
      next={{ title: "Skill", href: "/docs/skill" }}
      action={<AgentPrompt />}
    >
      <DocsSection title="Prerequisites">
        <p>
          A project with{" "}
          <TextLink href="https://tailwindcss.com">Tailwind CSS</TextLink> and{" "}
          <TextLink href="https://ui.shadcn.com">shadcn/ui</TextLink> set up.
        </p>
      </DocsSection>

      <DocsSection title="Installation">
        <p>Run the following command to add the map component:</p>
        <InstallCommand name="@mapcn/map" />
        <p>
          This will install <DocsCode>maplibre-gl</DocsCode> and add the map
          component to your project.
        </p>
        <p>
          Using a strict Content Security Policy? See{" "}
          <TextLink href="/docs/web-worker">Web Worker</TextLink>.
        </p>
      </DocsSection>

      <DocsSection title="Usage">
        <p>Import and use the map component:</p>
        <CodeBlock code={usageCode} />
        <Card className="h-[320px] overflow-hidden rounded-lg p-0">
          <Map center={[-74.006, 40.7128]} zoom={11}>
            <MapControls />
          </Map>
        </Card>
        <DocsNote>
          <strong>Note:</strong> The map uses free CARTO basemap tiles by
          default. Tiles automatically switch between light and dark themes.
          Read{" "}
          <TextLink href="/docs/basemaps#going-to-production">
            Going to Production
          </TextLink>{" "}
          before you ship.
        </DocsNote>
      </DocsSection>
    </DocsLayout>
  );
}
