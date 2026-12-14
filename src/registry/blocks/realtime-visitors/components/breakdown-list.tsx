"use client";

import { cn } from "@/lib/utils";

interface BreakdownRow {
  id: string;
  label: string;
  image?: string;
  visitors: number;
}

interface BreakdownListProps {
  rows: BreakdownRow[];
  selectedId?: string | null;
  onSelect?: (id: string) => void;
}

const ROW_CLASS =
  "group relative flex w-full items-center gap-2.5 rounded-md px-2.5 py-2.5 text-left text-sm";

export function BreakdownList({
  rows,
  selectedId,
  onSelect,
}: BreakdownListProps) {
  const highest = Math.max(1, ...rows.map(({ visitors }) => visitors));

  return (
    <ul className="scroll-fade no-scrollbar h-80 space-y-1.5 overflow-y-auto md:h-full">
      {rows.map(({ id, label, image, visitors }) => {
        const content = (
          <>
            <span
              className="bg-chart-2/20 group-aria-pressed:bg-chart-2/40 absolute inset-y-0 left-0 rounded-md transition-[width] duration-500"
              style={{ width: `${(visitors / highest) * 100}%` }}
              aria-hidden
            />
            {image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={image}
                alt=""
                draggable={false}
                className="ring-foreground/10 relative h-3 w-4 rounded-[2px] ring-1"
              />
            )}
            <span className="relative flex-1 truncate">{label}</span>
            <span className="relative font-medium tabular-nums">
              {visitors}
            </span>
          </>
        );

        return (
          <li key={id}>
            {onSelect ? (
              <button
                type="button"
                onClick={() => onSelect(id)}
                aria-pressed={id === selectedId}
                className={cn(
                  ROW_CLASS,
                  "hover:bg-chart-2/10 focus-visible:ring-ring aria-pressed:bg-chart-2/15 outline-none focus-visible:ring-2 focus-visible:ring-inset",
                )}
              >
                {content}
              </button>
            ) : (
              <div className={ROW_CLASS}>{content}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
