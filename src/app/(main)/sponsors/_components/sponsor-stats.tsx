import { Suspense } from "react";

import { getStarCount } from "@/components/github-button";
import { Skeleton } from "@/components/ui/skeleton";
import { siteStats } from "@/lib/sponsors";

export function SponsorStats() {
  return (
    <div className="bg-muted ring-foreground/5 dark:bg-muted/30 mx-auto w-full max-w-4xl rounded-2xl p-2 ring-1">
      <dl className="bg-background ring-foreground/10 dark:ring-foreground/5 grid grid-cols-3 divide-x rounded-lg text-center shadow-xs ring-1">
        {siteStats.map((stat) => (
          <Stat key={stat.label} label={stat.label}>
            {stat.value}
          </Stat>
        ))}
        <Stat label="GitHub stars">
          <Suspense
            fallback={
              <Skeleton className="h-8 w-14 sm:h-9 sm:w-16 md:h-10 md:w-20" />
            }
          >
            <Stars />
          </Suspense>
        </Stat>
      </dl>
    </div>
  );
}

function Stat({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col-reverse items-center justify-end gap-1.5 px-2 py-4 sm:p-6 md:px-8 md:py-7">
      <dt className="text-muted-foreground text-xs sm:text-sm">{label}</dt>
      <dd className="text-2xl font-semibold tracking-tight tabular-nums sm:text-3xl md:text-4xl">
        {children}
      </dd>
    </div>
  );
}

async function Stars() {
  return (await getStarCount())?.toUpperCase() ?? "—";
}
