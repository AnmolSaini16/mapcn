"use client";

import { ArrowUpRight, Check, ChevronDown, Copy, X } from "lucide-react";
import { usePathname } from "next/navigation";

import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { getCopyLabel, useCopy } from "@/hooks/use-copy";
import { trackEvent } from "@/lib/events";
import { siteUrl } from "@/lib/metadata";

export function CopyPage({ markdown }: { markdown: string }) {
  const pathname = usePathname();
  const { status, copy } = useCopy();

  const StatusIcon = { idle: Copy, copied: Check, failed: X }[status];
  const markdownPath = `${pathname}.md`;
  const prompt = encodeURIComponent(
    `Read ${siteUrl}${markdownPath}, I want to ask questions about it.`,
  );

  const links = [
    { label: "View as Markdown", href: markdownPath },
    { label: "Open in ChatGPT", href: `https://chatgpt.com/?q=${prompt}` },
    { label: "Open in Claude", href: `https://claude.ai/new?q=${prompt}` },
  ];

  async function copyPage() {
    if (await copy(markdown)) {
      trackEvent({ name: "copy_docs_page", properties: { page: pathname } });
    }
  }

  return (
    <ButtonGroup>
      <Button
        type="button"
        size="sm"
        variant="outline"
        className="dark:bg-transparent"
        onClick={copyPage}
      >
        <StatusIcon className="size-3.5" />
        Copy page
        <span className="sr-only" aria-live="polite">
          {getCopyLabel(status, "")}
        </span>
      </Button>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            type="button"
            variant="outline"
            className="dark:bg-transparent"
            size="icon-sm"
            aria-label="More page options"
          >
            <ChevronDown />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48">
          {links.map(({ label, href }) => (
            <DropdownMenuItem key={label} asChild>
              <a href={href} target="_blank" rel="noopener noreferrer">
                {label}
                <ArrowUpRight className="ml-auto size-3.5" />
              </a>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </ButtonGroup>
  );
}
