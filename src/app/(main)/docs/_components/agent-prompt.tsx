"use client";

import { Check, Copy, X } from "lucide-react";

import { mapInstallAgentPrompt } from "@/lib/llm-prompts";
import { Button } from "@/components/ui/button";
import { getCopyLabel, useCopy } from "@/hooks/use-copy";
import { trackEvent } from "@/lib/events";

export function AgentPrompt() {
  const { status, copy } = useCopy();

  const StatusIcon = { idle: Copy, copied: Check, failed: X }[status];

  async function copyPrompt() {
    if (await copy(mapInstallAgentPrompt)) {
      trackEvent({ name: "copy_agent_prompt" });
    }
  }

  return (
    <div className="bg-muted/50 ring-foreground/5 dark:bg-muted/30 w-full rounded-xl p-1 ring-1">
      <div className="flex items-center justify-between gap-4 p-0.5 pl-3">
        <p className="text-sm font-medium">Agent prompt</p>
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          onClick={copyPrompt}
          aria-label={getCopyLabel(status, "Copy prompt")}
          className="text-muted-foreground"
        >
          <StatusIcon />
        </Button>
      </div>
      <div className="bg-background ring-foreground/5 mt-1 rounded-lg p-4 shadow-xs ring-1">
        <p className="text-muted-foreground line-clamp-2 text-sm leading-relaxed">
          {mapInstallAgentPrompt}
        </p>
      </div>
    </div>
  );
}
