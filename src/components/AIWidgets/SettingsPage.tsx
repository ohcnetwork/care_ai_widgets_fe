import { useAtom } from "jotai";
import {
  AlertTriangle,
  CircleCheck,
  Gauge,
  LayoutTemplate,
  ListChecks,
  MoreHorizontal,
  PenSquare,
  Plus,
  Quote,
  Search,
  Sparkles,
  Trash2,
} from "lucide-react";
import { type ReactNode, useMemo, useState } from "react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import useAuthUser from "@/hooks/useAuthUser";
import { useTranslation } from "@/hooks/useTranslation";

import { EditorDialog } from "@/components/AIWidgets/EditorDialog";
import { newWidgetId, widgetsAtomFor } from "@/components/AIWidgets/store";
import { TEMPLATES } from "@/components/AIWidgets/templates";
import { Widget, WidgetType } from "@/components/AIWidgets/types";
import { PluginScope } from "@/components/PluginScope";

const TYPE_META: Record<
  WidgetType,
  { kind: string; icon: React.ComponentType<{ className?: string }> }
> = {
  markdown: { kind: "ai_widgets__kind_markdown", icon: PenSquare },
  "cited-summary": { kind: "ai_widgets__kind_cited_summary", icon: Quote },
  "ranked-list": { kind: "ai_widgets__kind_ranked_list", icon: ListChecks },
  score: { kind: "ai_widgets__kind_score", icon: Gauge },
  alerts: { kind: "ai_widgets__kind_alerts", icon: AlertTriangle },
};

const GROUPS: {
  id: string;
  name: string;
  types: WidgetType[];
  needsReview: boolean;
}[] = [
  {
    id: "summaries",
    name: "ai_widgets__group_summaries",
    types: ["cited-summary", "markdown"],
    needsReview: false,
  },
  {
    id: "decision_support",
    name: "ai_widgets__group_decision_support",
    types: ["ranked-list", "alerts"],
    needsReview: true,
  },
  {
    id: "scores",
    name: "ai_widgets__group_scores",
    types: ["score"],
    needsReview: false,
  },
];

const groupOf = (type: WidgetType) =>
  GROUPS.find((g) => g.types.includes(type));

const matches = (value: string, search: string) =>
  value.toLowerCase().includes(search);

function WidgetCard({
  icon: Icon,
  title,
  subtitle,
  description,
  badge,
  chips,
  actions,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  subtitle?: string;
  description: string;
  badge?: ReactNode;
  chips: ReactNode;
  actions: ReactNode;
}) {
  return (
    <Card className="hover:border-primary/30 flex h-full flex-col transition-all hover:shadow-md">
      <CardHeader className="flex-1 space-y-3 pb-4">
        <div className="flex items-start gap-3">
          <div className="border-border bg-soft-background flex size-14 shrink-0 items-center justify-center rounded-2xl border text-amber-700 shadow-sm dark:text-amber-400">
            <Icon className="size-6" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-2">
              <CardTitle className="line-clamp-1">{title}</CardTitle>
              {badge}
            </div>
            {subtitle && (
              <div className="text-soft-foreground text-xs italic">
                {subtitle}
              </div>
            )}
            <p className="text-muted-foreground mt-1 line-clamp-2 text-sm">
              {description}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5">{chips}</div>
      </CardHeader>
      <CardContent className="pt-0">{actions}</CardContent>
    </Card>
  );
}

function EmptyState({
  message,
  action,
}: {
  message: string;
  action?: ReactNode;
}) {
  return (
    <div className="border-border flex flex-col items-center gap-3 rounded-xl border border-dashed px-6 py-12 text-center">
      <div className="flex size-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600">
        <Sparkles className="size-5" />
      </div>
      <p className="text-muted-foreground max-w-md text-sm">{message}</p>
      {action}
    </div>
  );
}

export function AIWidgetsSettingsPage() {
  const { t } = useTranslation();
  const authUser = useAuthUser();
  const widgetsAtom = useMemo(
    () => widgetsAtomFor(authUser.id ?? authUser.username),
    [authUser.id, authUser.username],
  );
  const [widgets, setWidgets] = useAtom(widgetsAtom);
  const [editing, setEditing] = useState<Widget | null>(null);
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState("widgets");
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const startNew = (preset?: Partial<Widget>) => {
    setEditing({
      id: newWidgetId(),
      name: preset?.name ?? "",
      type: preset?.type ?? "markdown",
      prompt: preset?.prompt ?? "",
      model: preset?.model ?? "gpt-4.1-mini",
      enabled: true,
    });
    setOpen(true);
  };

  const saveWidget = (next: Widget) => {
    setWidgets((prev) => {
      const exists = prev.some((w) => w.id === next.id);
      if (exists) return prev.map((w) => (w.id === next.id ? next : w));
      return [...prev, next];
    });
    toast.success(t("ai_widgets__saved"));
    setOpen(false);
    setEditing(null);
  };

  const deleteWidget = (id: string) => {
    setWidgets((prev) => prev.filter((w) => w.id !== id));
    toast.success(t("ai_widgets__deleted"));
  };

  const toggle = (id: string, enabled: boolean) => {
    setWidgets((prev) =>
      prev.map((w) => (w.id === id ? { ...w, enabled } : w)),
    );
    toast.success(
      enabled ? t("ai_widgets__turned_on") : t("ai_widgets__turned_off"),
    );
  };

  const term = search.trim().toLowerCase();
  const inFilter = (type: WidgetType) =>
    filter === "all" || groupOf(type)?.id === filter;

  const visibleWidgets = widgets.filter(
    (w) =>
      inFilter(w.type as WidgetType) &&
      (!term || matches(w.name, term) || matches(w.prompt, term)),
  );
  const visibleTemplates = TEMPLATES.filter(
    (tpl) =>
      inFilter(tpl.type) &&
      (!term || matches(tpl.name, term) || matches(tpl.description, term)),
  );

  return (
    <PluginScope>
      <div className="mx-auto max-w-7xl space-y-4 p-4">
        <section className="border-border from-primary/5 relative overflow-hidden rounded-2xl border bg-linear-to-br to-transparent px-6 py-7">
          <div className="from-primary/5 pointer-events-none absolute top-0 right-0 h-full w-1/3 bg-linear-to-l to-transparent" />
          <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600">
                <Sparkles className="size-5" />
              </div>
              <div>
                <h1 className="text-2xl font-bold tracking-tight">
                  {t("ai_widgets__page_title")}
                </h1>
                <p className="text-muted-foreground max-w-xl text-sm">
                  {t("ai_widgets__page_desc")}
                </p>
              </div>
            </div>
            <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:items-center">
              <div className="relative w-full sm:w-64">
                <Search className="text-muted-foreground absolute top-1/2 left-3 size-4 -translate-y-1/2" />
                <Input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={t("ai_widgets__search_placeholder")}
                  className="bg-background pl-9 md:pl-9"
                />
              </div>
              <Button onClick={() => startNew()}>
                <Plus />
                {t("ai_widgets__new")}
              </Button>
            </div>
          </div>
        </section>

        <Tabs value={tab} onValueChange={setTab}>
          <div className="flex flex-col gap-3">
            <TabsList>
              <TabsTrigger value="widgets" className="gap-1.5">
                <CircleCheck className="size-4" />
                {t("ai_widgets__tab_widgets")}
                {widgets.length > 0 && (
                  <Badge variant="secondary" size="xs">
                    {widgets.length}
                  </Badge>
                )}
              </TabsTrigger>
              <TabsTrigger value="templates" className="gap-1.5">
                <LayoutTemplate className="size-4" />
                {t("ai_widgets__tab_templates")}
              </TabsTrigger>
            </TabsList>

            <div className="flex flex-wrap gap-2">
              {[{ id: "all", name: "ai_widgets__filter_all" }, ...GROUPS].map(
                (g) => (
                  <Button
                    key={g.id}
                    size="sm"
                    variant={filter === g.id ? "default" : "outline"}
                    className="rounded-full"
                    aria-pressed={filter === g.id}
                    onClick={() => setFilter(g.id)}
                  >
                    {t(g.name)}
                  </Button>
                ),
              )}
            </div>
          </div>

          <TabsContent value="widgets" className="mt-4">
            {widgets.length === 0 ? (
              <EmptyState
                message={t("ai_widgets__no_widgets_yet")}
                action={
                  <Button variant="outline" onClick={() => setTab("templates")}>
                    {t("ai_widgets__browse_templates")}
                  </Button>
                }
              />
            ) : visibleWidgets.length === 0 ? (
              <EmptyState message={t("ai_widgets__no_results")} />
            ) : (
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {visibleWidgets.map((w) => {
                  const meta =
                    TYPE_META[w.type as WidgetType] ?? TYPE_META.markdown;
                  return (
                    <WidgetCard
                      key={w.id}
                      icon={meta.icon}
                      title={w.name || t("ai_widgets__untitled")}
                      subtitle={w.model}
                      description={w.prompt}
                      badge={
                        <Badge
                          variant={w.enabled ? "primary" : "secondary"}
                          className="shrink-0"
                        >
                          {w.enabled
                            ? t("ai_widgets__on")
                            : t("ai_widgets__off")}
                        </Badge>
                      }
                      chips={
                        <Badge
                          variant="secondary"
                          size="sm"
                          className="uppercase"
                        >
                          {t(meta.kind)}
                        </Badge>
                      }
                      actions={
                        <div className="flex items-center gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              setEditing(w);
                              setOpen(true);
                            }}
                          >
                            <PenSquare />
                            {t("ai_widgets__edit")}
                          </Button>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button size="icon-sm" variant="outline">
                                <MoreHorizontal />
                                <span className="sr-only">
                                  {t("ai_widgets__more_actions")}
                                </span>
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent>
                              <DropdownMenuItem
                                variant="destructive"
                                onSelect={() => deleteWidget(w.id)}
                              >
                                <Trash2 />
                                {t("ai_widgets__delete")}
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                          <Switch
                            checked={w.enabled}
                            onCheckedChange={(v) => toggle(w.id, v)}
                            aria-label={t("ai_widgets__on")}
                            className="ml-auto"
                          />
                        </div>
                      }
                    />
                  );
                })}
              </div>
            )}
          </TabsContent>

          <TabsContent value="templates" className="mt-4">
            {visibleTemplates.length === 0 ? (
              <EmptyState message={t("ai_widgets__no_results")} />
            ) : (
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {visibleTemplates.map((tpl) => {
                  const meta = TYPE_META[tpl.type] ?? TYPE_META.markdown;
                  const added = widgets.some((w) => w.name === tpl.name);
                  return (
                    <WidgetCard
                      key={tpl.name}
                      icon={meta.icon}
                      title={tpl.name}
                      description={tpl.description}
                      chips={
                        <>
                          <Badge
                            variant="secondary"
                            size="sm"
                            className="uppercase"
                          >
                            {t(meta.kind)}
                          </Badge>
                          {groupOf(tpl.type)?.needsReview && (
                            <Badge variant="amber" size="sm">
                              {t("ai_widgets__review_before_enabling")}
                            </Badge>
                          )}
                        </>
                      }
                      actions={
                        <Button
                          className="w-full"
                          variant={added ? "tertiary" : "default"}
                          disabled={added}
                          onClick={() => startNew(tpl)}
                        >
                          {added ? <CircleCheck /> : <Plus />}
                          {added
                            ? t("ai_widgets__added")
                            : t("ai_widgets__add")}
                        </Button>
                      }
                    />
                  );
                })}
              </div>
            )}
          </TabsContent>
        </Tabs>

        {editing && (
          <EditorDialog
            open={open}
            onOpenChange={setOpen}
            widget={editing}
            onSave={saveWidget}
          />
        )}
      </div>
    </PluginScope>
  );
}
