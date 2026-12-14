"use client";

import { useEffect, useState } from "react";

import { VisitorGlobe } from "./components/visitor-globe";
import { VisitorPanel } from "./components/visitor-panel";
import { getSnapshot, UPDATE_INTERVAL_MS } from "./data";

export default function Page() {
  const [updates, setUpdates] = useState(0);
  const [selectedCode, setSelectedCode] = useState<string | null>(null);

  const { visitorCount, eventCount, countries, sources } = getSnapshot(updates);

  useEffect(() => {
    const interval = setInterval(
      () => setUpdates((count) => count + 1),
      UPDATE_INTERVAL_MS,
    );
    return () => clearInterval(interval);
  }, []);

  const toggleCountry = (code: string) =>
    setSelectedCode((current) => (current === code ? null : code));

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <div className="bg-card text-card-foreground flex w-full max-w-6xl flex-col overflow-hidden rounded-xl border md:h-[580px] md:flex-row">
        <div className="relative h-[424px] min-w-0 pt-20 md:h-auto md:flex-1 md:pt-0">
          <VisitorGlobe
            countries={countries}
            selectedCode={selectedCode}
            onSelect={toggleCountry}
          />

          <div className="pointer-events-none absolute top-5 left-5">
            <p className="text-muted-foreground flex items-center gap-2 text-xs">
              <span className="size-1.5 rounded-full bg-emerald-500" />
              Active visitors
            </p>
            <p className="mt-1 text-4xl font-semibold tracking-tight tabular-nums">
              {visitorCount}
            </p>
          </div>
        </div>

        <VisitorPanel
          eventCount={eventCount}
          countries={countries}
          sources={sources}
          selectedCode={selectedCode}
          onSelect={toggleCountry}
        />
      </div>
    </div>
  );
}
