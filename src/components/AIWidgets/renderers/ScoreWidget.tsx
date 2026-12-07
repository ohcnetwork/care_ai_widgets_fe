import { MapPin } from "lucide-react";

import { Badge } from "@/components/ui/badge";

import { ScoreOutput, ScoreSeverity } from "@/components/AIWidgets/types";

const SEVERITY_STYLE: Record<
  ScoreSeverity,
  { variant: "success" | "yellow" | "warning" | "destructive"; bar: string }
> = {
  low: { variant: "success", bar: "bg-emerald-500" },
  moderate: { variant: "yellow", bar: "bg-yellow-500" },
  high: { variant: "warning", bar: "bg-orange-500" },
  critical: { variant: "destructive", bar: "bg-red-500" },
};

export function ScoreWidget({ output }: { output: ScoreOutput }) {
  const sev = output.severity ?? "low";
  const style = SEVERITY_STYLE[sev] ?? SEVERITY_STYLE.low;

  return (
    <div className="text-foreground flex flex-col gap-2 text-sm">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-baseline gap-2">
          <span className="text-3xl leading-none font-semibold">
            {output.score}
          </span>
          {output.scale && (
            <span className="text-soft-foreground text-xs">{output.scale}</span>
          )}
        </div>
        <div className="flex flex-col items-end gap-1">
          <span className="text-muted-foreground text-xs font-medium tracking-wider uppercase">
            {output.title}
          </span>
          {output.severity && (
            <Badge
              variant={style.variant}
              size="xs"
              className="tracking-wide uppercase"
            >
              {output.severity}
            </Badge>
          )}
        </div>
      </div>

      {output.interpretation && (
        <p className="text-muted-foreground text-sm italic">
          {output.interpretation}
        </p>
      )}

      {output.components && output.components.length > 0 && (
        <ul className="divide-border flex flex-col divide-y rounded-md border text-xs">
          {output.components.map((c, idx) => (
            <li
              key={idx}
              className="flex items-center justify-between gap-2 px-3 py-1.5"
            >
              <span className="text-muted-foreground truncate">{c.name}</span>
              <span className="text-soft-foreground flex shrink-0 items-center gap-2">
                <span>{c.value}</span>
                <span
                  className={`rounded-sm px-1 py-px text-[10px] font-medium text-white tabular-nums ${style.bar}`}
                >
                  +{c.contribution}
                </span>
              </span>
            </li>
          ))}
        </ul>
      )}

      {output.source_note && (
        <div className="text-soft-foreground flex items-center gap-1 text-xs">
          <MapPin className="size-3" />
          {output.source_note}
        </div>
      )}
    </div>
  );
}
