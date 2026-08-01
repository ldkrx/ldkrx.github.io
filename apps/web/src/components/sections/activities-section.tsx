import { useEffect, useRef, useState } from "react";
import { Button } from "../ui/button";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../ui/tooltip";
import { ScrollArea, ScrollBar } from "../ui/scroll-area";
import type { Contributions } from "@/lib/github";
import { contributionsApiUrl } from "@/data";
import { IconAlertTriangle, IconExternalLink, IconRefresh } from "@tabler/icons-react";

const CELL_SIZE = 9;
const CELL_GAP = 3;
const LEVEL_COLORS = ["#3f3f46", "#71717a", "#a1a1aa", "#d4d4d8", "#fafafa"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const WEEKDAY_LABELS = ["", "Mon", "", "Wed", "", "Fri", ""];

function addDays(date: Date, days: number): Date {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

function dateKey(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

function formatDate(key: string): string {
  const [year, month, day] = key.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString(undefined, {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function computeStreaks(days: Contributions["days"]): { current: number; longest: number } {
  const isActive = (date: Date) => (days[dateKey(date)]?.count ?? 0) > 0;

  let cursor = new Date();
  if (!isActive(cursor)) cursor = addDays(cursor, -1);
  let current = 0;
  while (isActive(cursor)) {
    current++;
    cursor = addDays(cursor, -1);
  }

  let longest = 0;
  let run = 0;
  for (const key of Object.keys(days).sort()) {
    run = days[key].count > 0 ? run + 1 : 0;
    longest = Math.max(longest, run);
  }

  return { current, longest };
}

async function loadContributions(): Promise<Contributions | null> {
  try {
    const res = await fetch(contributionsApiUrl, { signal: AbortSignal.timeout(10_000) });
    if (!res.ok) return null;
    return (await res.json()) as Contributions;
  } catch {
    return null;
  }
}

export function ActivitiesSection() {
  const [data, setData] = useState<Contributions | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(false);
    loadContributions()
      .then((result) => {
        if (!active) return;
        if (result) {
          setData(result);
        } else {
          setError(true);
        }
      })
      .catch(() => {
        if (active) setError(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [attempt]);

  if (loading) return <ActivitiesPlaceholder />;
  if (error) return <ActivitiesError onRetry={() => setAttempt((attempt) => attempt + 1)} />;
  if (!data) return null;

  return <ActivitiesChart data={data} />;
}

function ActivitiesPlaceholder() {
  return (
    <section className="max-w-3xl w-full mx-auto px-4">
      <Card>
        <CardHeader>
          <CardTitle>Activities</CardTitle>
          <CardDescription className="shimmer">Loading contributions...</CardDescription>
        </CardHeader>
      </Card>
    </section>
  );
}

function ActivitiesError({ onRetry }: { onRetry: () => void }) {
  return (
    <section className="max-w-3xl w-full mx-auto px-4">
      <Card>
        <CardHeader>
          <CardTitle>Activities</CardTitle>
          <CardDescription className="flex items-center gap-1.5">
            <IconAlertTriangle className="size-4" />
            Failed to load contributions.
          </CardDescription>
          <CardAction>
            <Button variant={"outline"} size={"xs"} onClick={onRetry}>
              <IconRefresh />
              Retry
            </Button>
          </CardAction>
        </CardHeader>
      </Card>
    </section>
  );
}

function ActivitiesChart({ data }: { data: Contributions }) {
  const { total, days } = data;

  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const viewport = sectionRef.current?.querySelector<HTMLElement>(
      '[data-slot="scroll-area-viewport"]',
    );
    if (!viewport) return;
    viewport.scrollLeft = viewport.scrollWidth - viewport.clientWidth;
  }, []);

  const today = new Date();
  const start = addDays(today, -364);
  start.setDate(start.getDate() - start.getDay());

  const columns: { key: string; count: number; level: number; future: boolean }[][] = [];
  const monthLabels: { label: string; column: number }[] = [];
  const seenMonths = new Set<string>();
  const firstWeekSpansMonths = addDays(start, 6).getMonth() !== start.getMonth();
  let skippedPartialFirstMonth = false;

  for (let week = 0; ; week++) {
    const sunday = addDays(start, week * 7);
    if (sunday > today) break;
    const column = [];
    for (let dayIndex = 0; dayIndex < 7; dayIndex++) {
      const date = addDays(sunday, dayIndex);
      const future = date > today;
      const key = dateKey(date);
      const month = key.slice(0, 7);
      if (!future && !seenMonths.has(month)) {
        seenMonths.add(month);
        if (week === 0 && firstWeekSpansMonths && !skippedPartialFirstMonth) {
          skippedPartialFirstMonth = true;
        } else {
          monthLabels.push({ label: MONTHS[date.getMonth()], column: week });
        }
      }
      column.push({ key, count: days[key]?.count ?? 0, level: days[key]?.level ?? 0, future });
    }
    columns.push(column);
  }

  const { current, longest } = computeStreaks(days);

  return (
    <TooltipProvider>
      <section ref={sectionRef} className="max-w-3xl w-full mx-auto px-4 min-w-0">
        <Card>
          <CardHeader>
            <CardTitle>Activities</CardTitle>
            <CardDescription>
              {total.toLocaleString()} contributions in the last year
            </CardDescription>
            <CardAction>
              <Button
                variant={"link"}
                nativeButton={false}
                size={"xs"}
                render={
                  <a href="https://github.com/ldkrx" target="_blank" rel="noopener noreferrer">
                    Open in GitHub
                    <IconExternalLink />
                  </a>
                }
              />
            </CardAction>
          </CardHeader>
          <CardContent>
            <div className="mb-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
              <span>
                <span className="font-medium text-foreground">{current}</span> day current streak
              </span>
              <span className="h-3 w-px bg-border" />
              <span>
                <span className="font-medium text-foreground">{longest}</span> day longest streak
              </span>
            </div>
            <div className="flex gap-2">
              <div
                className="grid shrink-0 pt-4 text-[10px] leading-none text-muted-foreground"
                style={{ gap: CELL_GAP, gridTemplateRows: `repeat(7, minmax(0, 1fr))` }}
              >
                {WEEKDAY_LABELS.map((label, index) => (
                  <span key={index} className="flex items-center">
                    {label}
                  </span>
                ))}
              </div>
              <ScrollArea className="min-w-0 flex-1 pb-2.5">
                <div
                  className="relative h-4 overflow-hidden text-[10px] text-muted-foreground"
                  style={{
                    width: "100%",
                    minWidth: columns.length * (CELL_SIZE + CELL_GAP) - CELL_GAP,
                  }}
                >
                  {monthLabels.map((month) => (
                    <span
                      key={month.column}
                      className="absolute top-0"
                      style={{ left: `${(month.column / columns.length) * 100}%` }}
                    >
                      {month.label}
                    </span>
                  ))}
                </div>
                <div
                  className="grid w-full"
                  style={{
                    gridAutoFlow: "column",
                    gridTemplateColumns: `repeat(${columns.length}, minmax(0, 1fr))`,
                    gridTemplateRows: `repeat(7, auto)`,
                    gap: CELL_GAP,
                    minWidth: columns.length * (CELL_SIZE + CELL_GAP) - CELL_GAP,
                  }}
                >
                  {columns.flat().map((cell) =>
                    cell.future ? (
                      <div key={cell.key} className="aspect-square rounded-xs" />
                    ) : (
                      <Tooltip key={cell.key} disableHoverablePopup>
                        <TooltipTrigger
                          render={<div className="aspect-square rounded-xs" />}
                          style={{ backgroundColor: LEVEL_COLORS[cell.level] }}
                          title={`${cell.count} contribution${cell.count === 1 ? "" : "s"} on ${formatDate(cell.key)}`}
                        />
                        <TooltipContent>{`${cell.count} contribution${cell.count === 1 ? "" : "s"} on ${formatDate(cell.key)}`}</TooltipContent>
                      </Tooltip>
                    ),
                  )}
                </div>
                <ScrollBar orientation="horizontal" />
              </ScrollArea>
            </div>
            <div className="mt-3 flex items-center gap-1.5 text-[10px] text-muted-foreground">
              <span>Less</span>
              {LEVEL_COLORS.map((color) => (
                <span
                  key={color}
                  className="size-2.5 rounded-xs"
                  style={{ backgroundColor: color }}
                />
              ))}
              <span>More</span>
            </div>
          </CardContent>
        </Card>
      </section>
    </TooltipProvider>
  );
}
