"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

function useActiveItem(itemIds: string[]) {
  const [activeId, setActiveId] = React.useState<string | null>(
    () => itemIds[0] ?? null,
  );
  const lockRef = React.useRef<{ y: number | null } | null>(null);

  React.useEffect(() => {
    const update = () => {
      const lock = lockRef.current;
      if (lock) {
        if (lock.y === null) {
          lock.y = window.scrollY;
          return;
        }
        if (Math.abs(window.scrollY - lock.y) < 1) {
          return;
        }
        lockRef.current = null;
      }

      const { scrollHeight } = document.documentElement;
      const isAtBottom =
        scrollHeight > window.innerHeight &&
        window.innerHeight + window.scrollY >= scrollHeight - 4;
      if (isAtBottom) {
        setActiveId(itemIds[itemIds.length - 1] ?? null);
        return;
      }

      let current = itemIds[0] ?? null;
      for (const id of itemIds) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (top !== undefined && top <= 128) {
          current = id;
        }
      }
      setActiveId(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [itemIds]);

  const selectItem = React.useCallback((id: string) => {
    lockRef.current = { y: null };
    setActiveId(id);
  }, []);

  return [activeId, selectItem] as const;
}

interface TocItem {
  title: string;
  slug: string;
}

interface DocsTocProps {
  items: TocItem[];
  className?: string;
}

export function DocsToc({ items, className }: DocsTocProps) {
  const itemIds = React.useMemo(() => items.map((item) => item.slug), [items]);
  const [activeHeading, selectItem] = useActiveItem(itemIds);

  if (!items?.length) {
    return null;
  }

  return (
    <nav aria-label="On this page" className={cn("flex flex-col", className)}>
      <p className="text-foreground mb-4 text-sm font-medium">On this page</p>

      <div className="before:bg-border relative flex flex-col before:absolute before:inset-y-1.5 before:left-0 before:w-px">
        {items.map((item) => {
          const isActive = item.slug === activeHeading;
          return (
            <a
              key={item.slug}
              href={`#${item.slug}`}
              onClick={(event) => {
                if (
                  !event.metaKey &&
                  !event.ctrlKey &&
                  !event.shiftKey &&
                  !event.altKey
                ) {
                  selectItem(item.slug);
                }
              }}
              className={cn(
                "relative py-1.5 pl-3 text-sm no-underline transition-colors before:absolute before:inset-y-1.5 before:left-0 before:w-px",
                isActive
                  ? "text-foreground before:bg-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {item.title}
            </a>
          );
        })}
      </div>
    </nav>
  );
}
