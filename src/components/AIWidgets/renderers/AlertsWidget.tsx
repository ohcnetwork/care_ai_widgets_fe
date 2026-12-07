import { ChevronDown, ChevronRight } from "lucide-react";
import { useState } from "react";

import { cn } from "@/lib/utils";

import {
  AlertItem,
  AlertLevel,
  AlertsOutput,
} from "@/components/AIWidgets/types";

const LEVEL_CONFIG: Record<
  AlertLevel,
  { label: string; labelBg: string; surface: string; text: string }
> = {
  critical: {
    label: "HIGH",
    labelBg: "bg-red-700 text-white",
    surface:
      "border-red-200 bg-red-50 dark:border-red-400/35 dark:bg-red-400/10",
    text: "text-red-700 dark:text-red-300",
  },
  warning: {
    label: "MEDIUM",
    labelBg: "bg-yellow-500 text-white",
    surface:
      "border-yellow-300 bg-yellow-50 dark:border-yellow-400/35 dark:bg-yellow-400/10",
    text: "text-yellow-700 dark:text-yellow-300",
  },
  info: {
    label: "LOW",
    labelBg: "bg-gray-500 text-white",
    surface: "border-border bg-soft-background",
    text: "text-soft-foreground",
  },
};

export function AlertsWidget({ output }: { output: AlertsOutput }) {
  return (
    <div className="text-foreground flex flex-col gap-2 text-sm">
      {output.alerts.map((alert, idx) => (
        <AlertRow key={idx} alert={alert} />
      ))}
      {output.source_note && (
        <p className="text-soft-foreground text-xs italic">
          {output.source_note}
        </p>
      )}
    </div>
  );
}

function AlertRow({ alert }: { alert: AlertItem }) {
  const [expanded, setExpanded] = useState(false);
  const config = LEVEL_CONFIG[alert.level] ?? LEVEL_CONFIG.info;

  return (
    <div className={cn("overflow-hidden rounded-md border", config.surface)}>
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        aria-expanded={expanded}
        className="focus-visible:ring-ring/50 flex w-full items-center text-left outline-none focus-visible:ring-3 focus-visible:ring-inset"
      >
        <div
          className={cn(
            "flex w-20 shrink-0 items-center justify-center self-stretch px-2 py-2 text-[10px] font-bold tracking-wide uppercase",
            config.labelBg,
          )}
        >
          {config.label}
        </div>
        <p className="text-foreground min-w-0 flex-1 truncate px-3 py-2 text-sm font-medium">
          {alert.title}
        </p>
        {expanded ? (
          <ChevronDown className="text-soft-foreground mr-3 size-4 shrink-0" />
        ) : (
          <ChevronRight className="text-soft-foreground mr-3 size-4 shrink-0" />
        )}
      </button>
      {expanded && (
        <div
          className={cn(
            "text-muted-foreground border-t px-3 py-2 text-xs leading-relaxed",
            config.surface,
          )}
        >
          {alert.message}
          {alert.recommendation && (
            <p className={cn("mt-1 text-xs font-medium", config.text)}>
              ↳ {alert.recommendation}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
