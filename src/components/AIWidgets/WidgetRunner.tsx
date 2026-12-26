import { useQuery } from "@tanstack/react-query";
import {
  ChevronDown,
  ChevronRight,
  Copy,
  Loader2,
  Play,
  RefreshCw,
} from "lucide-react";
import { useState } from "react";
import { useTranslation } from "@/hooks/useTranslation";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import { HttpError, request } from "@/lib/request";
import aiWidgetsApi from "@/components/AIWidgets/api";
import { AlertsWidget } from "@/components/AIWidgets/renderers/AlertsWidget";
import { CitedSummaryWidget } from "@/components/AIWidgets/renderers/CitedSummaryWidget";
import { MarkdownWidget } from "@/components/AIWidgets/renderers/MarkdownWidget";
import { RankedListWidget } from "@/components/AIWidgets/renderers/RankedListWidget";
import { ScoreWidget } from "@/components/AIWidgets/renderers/ScoreWidget";
import { SCHEMAS } from "@/components/AIWidgets/schemas";
import { outputToText } from "@/components/AIWidgets/summarize";
import {
  AlertsOutput,
  AskResponse,
  CitedSummaryOutput,
  MarkdownOutput,
  RankedListOutput,
  ScoreOutput,
  Widget,
} from "@/components/AIWidgets/types";

interface Props {
  widget: Widget;
  encounterId: string;
}

export function WidgetRunner({ widget, encounterId }: Props) {
  const { t } = useTranslation();
  const [collapsed, setCollapsed] = useState(false);

  const query = useQuery<AskResponse>({
    queryKey: ["ai-widget", widget.id, encounterId, widget.prompt, widget.type],
    queryFn: ({ signal }) =>
      request(aiWidgetsApi.ask, {
        pathParams: { encounterId },
        body: {
          prompt: widget.prompt,
          response_schema: SCHEMAS[widget.type],
        },
        signal,
      }) as Promise<AskResponse>,
    enabled: false,
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    retry: false,
  });

  const hasResult = query.isSuccess && query.data;
  const errorMsg = errorToString(query.error);

  return (
    <section className="bg-card text-card-foreground rounded-lg border border-orange-200 shadow-xs dark:border-orange-400/35">
      <header className="flex items-center justify-between gap-2 px-3 py-2">
        <button
          type="button"
          onClick={() => setCollapsed((v) => !v)}
          className="hover:text-foreground focus-visible:ring-ring/50 flex min-w-0 flex-1 items-center gap-2 rounded-sm text-left outline-none focus-visible:ring-3"
          aria-expanded={!collapsed}
        >
          {collapsed ? (
            <ChevronRight className="text-soft-foreground size-4 shrink-0" />
          ) : (
            <ChevronDown className="text-soft-foreground size-4 shrink-0" />
          )}
          <span
            className="size-1.5 shrink-0 rounded-full bg-amber-500"
            aria-hidden
          />
          <h3 className="truncate text-sm font-semibold">{widget.name}</h3>
          <Badge variant="amber" size="xs">
            AI
          </Badge>
        </button>
        <div className="text-soft-foreground flex shrink-0 items-center gap-2 text-xs">
          {hasResult && !query.isFetching && !collapsed && (
            <span className="hidden sm:inline">
              {t("ai_widgets__duration_seconds", {
                seconds: (query.data!.duration_ms / 1000).toFixed(1),
              })}
              {" · "}
              {query.data!.tool_calls.length} {t("ai_widgets__tool_calls")}
            </span>
          )}
          {!hasResult && !query.isFetching && (
            <Button size="xs" variant="outline" onClick={() => query.refetch()}>
              <Play />
              {t("ai_widgets__run")}
            </Button>
          )}
          {hasResult && !query.isFetching && (
            <Button size="xs" variant="ghost" onClick={() => query.refetch()}>
              <RefreshCw />
              {t("ai_widgets__rerun")}
            </Button>
          )}
          {query.isFetching && (
            <span className="flex items-center gap-1">
              <Loader2 className="size-3.5 animate-spin" />
              {t("ai_widgets__thinking")}
            </span>
          )}
        </div>
      </header>
      {!collapsed && (
        <div className="border-t px-3 py-3">
          {query.isFetching && !hasResult && (
            <p className="text-soft-foreground text-sm">
              {t("ai_widgets__thinking")}
            </p>
          )}
          {!query.isFetching && errorMsg && <ErrorState message={errorMsg} />}
          {!query.isFetching && !hasResult && !errorMsg && (
            <p className="text-soft-foreground text-sm">
              {t("ai_widgets__not_run_yet")}
            </p>
          )}
          {hasResult && (
            <RenderedOutput widget={widget} response={query.data!} />
          )}
        </div>
      )}
    </section>
  );
}

function ErrorState({ message }: { message: string }) {
  const { t } = useTranslation();
  return (
    <div className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-900 dark:border-red-400/35 dark:bg-red-400/15 dark:text-red-300">
      <div className="font-medium">{t("ai_widgets__error")}</div>
      <p className="mt-0.5 text-xs">{message}</p>
    </div>
  );
}

function RenderedOutput({
  widget,
  response,
}: {
  widget: Widget;
  response: AskResponse;
}) {
  const { t } = useTranslation();

  const body = (() => {
    if (widget.type === "markdown") {
      return <MarkdownWidget output={response.output as MarkdownOutput} />;
    }
    if (widget.type === "cited-summary") {
      return (
        <CitedSummaryWidget output={response.output as CitedSummaryOutput} />
      );
    }
    if (widget.type === "ranked-list") {
      return <RankedListWidget output={response.output as RankedListOutput} />;
    }
    if (widget.type === "score") {
      return <ScoreWidget output={response.output as ScoreOutput} />;
    }
    if (widget.type === "alerts") {
      return <AlertsWidget output={response.output as AlertsOutput} />;
    }
    return null;
  })();

  return (
    <div className="flex flex-col gap-2">
      {body}
      <div className="flex items-center justify-end pt-1">
        <Button
          type="button"
          size="xs"
          variant="ghost"
          className="text-soft-foreground"
          onClick={() => {
            void navigator.clipboard.writeText(
              outputToText(widget, response.output),
            );
            toast.success(t("ai_widgets__copied"));
          }}
        >
          <Copy />
          {t("ai_widgets__copy")}
        </Button>
      </div>
    </div>
  );
}

function errorToString(err: unknown): string | null {
  if (!err) return null;
  if (err instanceof HttpError) {
    // A refused request names its fields instead: { prompt: ["prompt exceeds 8000 characters"] }
    const reason =
      err.cause?.detail ?? Object.values(err.cause ?? {}).flat()[0];
    if (typeof reason === "string") return reason;
  }
  if (err instanceof Error) return err.message;
  if (typeof err === "string") return err;
  try {
    return JSON.stringify(err);
  } catch {
    return "Unknown error";
  }
}
