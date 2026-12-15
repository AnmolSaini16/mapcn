import { Metadata } from "next";

import { DocsCode, DocsLayout, DocsSection } from "../_components/docs";
import { CodeBlock } from "../_components/code-block";

const cspCode = `script-src 'self' https://unpkg.com;
worker-src 'self' blob:;`;

const selfHostWorkerCode = `cp node_modules/maplibre-gl/dist/maplibre-gl-worker.mjs \\
   node_modules/maplibre-gl/dist/maplibre-gl-shared.mjs \\
   public/`;

const workerUrlCode = `lib.setWorkerUrl("/maplibre-gl-worker.mjs");`;

export const metadata: Metadata = {
  title: "Web Worker",
};

export default function WebWorkerPage() {
  return (
    <DocsLayout
      title="Web Worker"
      description="Allow the MapLibre worker under a strict CSP, or host it yourself."
      prev={{ title: "Using MapLibre", href: "/docs/advanced-usage" }}
    >
      <DocsSection>
        <p>
          MapLibre parses tiles in a Web Worker, which ships as a separate file,
          so mapcn loads it from unpkg, pinned to your installed version. Most
          projects need no setup.
        </p>
      </DocsSection>

      <DocsSection title="Content Security Policy">
        <p>Under a strict CSP, the worker needs:</p>
        <CodeBlock code={cspCode} language="bash" showLineNumbers={false} />
        <p>Your basemap host needs its own entries alongside these.</p>
      </DocsSection>

      <DocsSection title="Self-Hosting">
        <p>
          To serve the worker yourself, copy both files into{" "}
          <DocsCode>public/</DocsCode> - they must sit side by side:
        </p>
        <CodeBlock
          code={selfHostWorkerCode}
          language="bash"
          showLineNumbers={false}
        />
        <p>
          Then replace the unpkg URL in <DocsCode>loadMapLibre()</DocsCode> near
          the top of the component:
        </p>
        <CodeBlock
          code={workerUrlCode}
          filename="components/ui/map.tsx"
          showLineNumbers={false}
        />
      </DocsSection>
    </DocsLayout>
  );
}
