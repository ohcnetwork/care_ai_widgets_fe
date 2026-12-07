import { useTranslation } from "@/hooks/useTranslation";

import { Badge } from "@/components/ui/badge";
import { Markdown } from "@/components/ui/markdown";

import { CitedSummaryOutput } from "@/components/AIWidgets/types";

export function CitedSummaryWidget({ output }: { output: CitedSummaryOutput }) {
  const { t } = useTranslation();
  return (
    <div className="text-foreground flex flex-col gap-2 text-sm">
      <Markdown content={output.summary} className="text-sm" />
      {output.citations?.length > 0 && (
        <div className="text-soft-foreground flex flex-wrap items-center gap-1 pt-1 text-xs">
          <span>{t("ai_widgets__grounded_in")}</span>
          {output.citations.map((c, idx) => (
            <Badge key={idx} title={c.tool} variant="amber" size="xs">
              {c.tag}
            </Badge>
          ))}
        </div>
      )}
    </div>
  );
}
