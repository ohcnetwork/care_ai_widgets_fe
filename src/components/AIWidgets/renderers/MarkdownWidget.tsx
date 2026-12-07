import { AlertTriangle, Info } from "lucide-react";

import { cn } from "@/lib/utils";

import { Markdown } from "@/components/ui/markdown";

import { MarkdownOutput } from "@/components/AIWidgets/types";

export function MarkdownWidget({ output }: { output: MarkdownOutput }) {
  return (
    <div className="text-foreground flex flex-col gap-3 text-sm">
      {output.title && (
        <h4 className="text-sm font-semibold">{output.title}</h4>
      )}
      {output.intro && (
        <Markdown
          content={output.intro}
          className="text-muted-foreground text-sm"
        />
      )}
      {output.sections?.map((section, idx) => (
        <Section key={idx} section={section} />
      ))}
      {output.footer_note && (
        <p className="text-soft-foreground text-xs italic">
          {output.footer_note}
        </p>
      )}
    </div>
  );
}

function Section({ section }: { section: MarkdownOutput["sections"][number] }) {
  const isWarning = section.callout === "warning";
  const isInfo = section.callout === "info";
  return (
    <div className="flex flex-col gap-1">
      <h5 className="text-soft-foreground text-xs font-semibold tracking-wider uppercase">
        {section.heading}
      </h5>
      {isWarning || isInfo ? (
        <div
          className={cn(
            "flex items-start gap-2 rounded-md border-l-2 p-2.5",
            isWarning
              ? "border-amber-400 bg-amber-50 dark:bg-amber-400/10"
              : "border-blue-400 bg-blue-50 dark:bg-blue-400/10",
          )}
        >
          {isWarning ? (
            <AlertTriangle className="mt-0.5 size-4 shrink-0 text-amber-600" />
          ) : (
            <Info className="mt-0.5 size-4 shrink-0 text-blue-600" />
          )}
          <Markdown content={section.markdown} className="text-sm" />
        </div>
      ) : (
        <Markdown content={section.markdown} className="text-sm" />
      )}
    </div>
  );
}
