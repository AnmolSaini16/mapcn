"use client";

import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { type Country, getFlagUrl, type Source } from "../data";
import { BreakdownList } from "./breakdown-list";

interface VisitorPanelProps {
  eventCount: number;
  countries: Country[];
  sources: Source[];
  selectedCode: string | null;
  onSelect: (code: string) => void;
}

export function VisitorPanel({
  eventCount,
  countries,
  sources,
  selectedCode,
  onSelect,
}: VisitorPanelProps) {
  return (
    <div className="flex min-h-0 flex-col p-5 md:w-96">
      <dl className="grid grid-cols-2 gap-4">
        <Stat label="Events" value={eventCount} />
        <Stat label="Countries" value={countries.length} />
      </dl>

      <Separator className="my-5" />

      <Tabs defaultValue="country" className="min-h-0 flex-1 gap-4">
        <div className="flex items-center justify-between">
          <TabsList>
            <TabsTrigger value="country">Country</TabsTrigger>
            <TabsTrigger value="source">Source</TabsTrigger>
          </TabsList>
          <span className="text-muted-foreground pr-2.5 text-xs">
            Active visitors
          </span>
        </div>

        <TabsContent value="country" className="min-h-0">
          <BreakdownList
            rows={countries.map(({ code, name, visitors }) => ({
              id: code,
              label: name,
              image: getFlagUrl(code),
              visitors,
            }))}
            selectedId={selectedCode}
            onSelect={onSelect}
          />
        </TabsContent>
        <TabsContent value="source" className="min-h-0">
          <BreakdownList
            rows={sources.map(({ name, visitors }) => ({
              id: name,
              label: name,
              visitors,
            }))}
          />
        </TabsContent>
      </Tabs>

      <p className="text-muted-foreground mt-4 text-xs leading-relaxed">
        Active in the last 5 minutes. Pick a country to locate it.
      </p>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <dt className="text-muted-foreground text-xs">{label}</dt>
      <dd className="mt-1 text-2xl font-semibold tracking-tight tabular-nums">
        {value}
      </dd>
    </div>
  );
}
