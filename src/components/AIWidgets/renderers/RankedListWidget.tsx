import { AlertTriangle, MapPin } from "lucide-react";

import { useTranslation } from "@/hooks/useTranslation";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import { RankedListOutput } from "@/components/AIWidgets/types";

const SCORE_COLOR: Record<string, string> = {
  Low: "bg-green-500",
  Mod: "bg-yellow-500",
  High: "bg-red-500",
};

export function RankedListWidget({ output }: { output: RankedListOutput }) {
  const { t } = useTranslation();
  return (
    <div className="text-foreground flex flex-col gap-2 text-sm">
      {output.title && (
        <h4 className="text-sm font-semibold">{output.title}</h4>
      )}
      <ul className="divide-border flex flex-col divide-y rounded-md border">
        {output.items?.map((item, idx) => (
          <li
            key={idx}
            className="flex items-center justify-between gap-2 px-3 py-2"
          >
            <div className="flex min-w-0 items-center gap-2">
              <span className="truncate text-sm font-medium">{item.name}</span>
              <Popover>
                <PopoverTrigger asChild>
                  <button
                    type="button"
                    className="text-soft-foreground hover:text-foreground text-xs underline underline-offset-2"
                  >
                    {t("ai_widgets__why")}
                  </button>
                </PopoverTrigger>
                <PopoverContent className="max-w-xs text-xs">
                  {item.why}
                </PopoverContent>
              </Popover>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <ScoreBar score={item.score} label={item.score_label} />
            </div>
          </li>
        ))}
      </ul>
      {output.disclaimer && (
        <div className="flex items-start gap-2 rounded-md border-l-2 border-amber-400 bg-amber-50 p-2.5 text-xs text-amber-900 dark:bg-amber-400/10 dark:text-amber-300">
          <AlertTriangle className="mt-0.5 size-3.5 shrink-0 text-amber-600" />
          <span>{output.disclaimer}</span>
        </div>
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

function ScoreBar({
  score,
  label,
}: {
  score: number;
  label: RankedListOutput["items"][number]["score_label"];
}) {
  const pct = Math.max(0, Math.min(100, score));
  return (
    <div className="flex items-center gap-2">
      <div className="bg-strong-background h-1.5 w-16 overflow-hidden rounded-full">
        <div
          className={`h-full ${SCORE_COLOR[label] ?? "bg-gray-400"}`}
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="text-muted-foreground text-xs whitespace-nowrap">
        {label} · {pct}%
      </span>
    </div>
  );
}
