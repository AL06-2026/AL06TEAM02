"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Filter, LayoutGrid, List, SlidersHorizontal } from "lucide-react";
import { JOB_LIST_GRID_CLASS, JobCard, JobFilterBox, JobRow } from "@/components/jobs";
import { AppliedFilterChips, type AppliedFilterChip } from "@/components/shared/AppliedFilterChips";
import { QuickFilterChips } from "@/components/shared/QuickFilterChips";
import { SortSelect } from "@/components/shared/SortSelect";
import { Button, EmptyState, Pagination, Reveal } from "@/components/ui";
import { cn } from "@/components/ui/utils";
import { jobs } from "@/data/jobs";
import { toPublicSubmittedJobs, type AdminJobStatus, type StatusOverride } from "@/lib/admin-storage";
import { getParamValues, JOB_SORT_OPTIONS, queryJobPostings, toURLSearchParams, type SearchParamsInput } from "@/lib/filters";
import { readStorageJSON, storageKeys } from "@/lib/storage";

type JobListItem = (typeof jobs)[number];

function regionOptions(items: JobListItem[]) {
  return Array.from(new Set(items.map((job) => job.region.split(" ")[0]))).sort((a, b) => a.localeCompare(b, "ko-KR"));
}

/** 등록 건수가 많은 분야를 상단 빠른 필터로 노출합니다. */
function topCategories(items: JobListItem[], max = 8) {
  const counts = new Map<string, number>();
  for (const job of items) counts.set(job.category, (counts.get(job.category) ?? 0) + 1);
  return Array.from(counts.entries())
    .sort((left, right) => right[1] - left[1] || left[0].localeCompare(right[0], "ko-KR"))
    .slice(0, max)
    .map(([category]) => category);
}

function appliedChips(searchParams: SearchParamsInput): AppliedFilterChip[] {
  const params = toURLSearchParams(searchParams);
  const chips: AppliedFilterChip[] = [];
  for (const value of getParamValues(params, "category")) chips.push({ param: "category", value, label: `분야: ${value}` });
  for (const value of getParamValues(params, "equipment")) chips.push({ param: "equipment", value, label: `장비: ${value}` });
  for (const value of getParamValues(params, "editingTools")) chips.push({ param: "editingTools", value, label: `편집 툴: ${value}` });
  for (const value of getParamValues(params, "region")) chips.push({ param: "region", value, label: `지역: ${value}` });
  for (const value of getParamValues(params, "subway")) chips.push({ param: "subway", value, label: `역세권: ${value}` });
  const career = params.get("career");
  const query = params.get("q");
  if (career) chips.push({ param: "career", value: career, label: `경력: ${career}` });
  if (query) chips.push({ param: "q", value: query, label: `검색: ${query}` });
  if (params.get("includeAnyCareer") === "1") chips.push({ param: "includeAnyCareer", value: "1", label: "무관포함" });
  return chips;
}

function visibleJobs() {
  const overrides = readStorageJSON<Record<string, StatusOverride<AdminJobStatus>>>(storageKeys.adminJobStatuses, {});
  const staticJobs = jobs
    .filter((job) => {
      const override = overrides[String(job.id)]?.status;
      return !override || override === "게시중" || override === "마감";
    })
    .map((job) => {
      const override = overrides[String(job.id)]?.status;
      return override === "마감" ? { ...job, status: "마감" as const } : job;
    });
  return [...toPublicSubmittedJobs(), ...staticJobs] as JobListItem[];
}

export function JobsPageClient() {
  const searchParams = useSearchParams();
  const currentSearchParams = useMemo(() => new URLSearchParams(searchParams.toString()), [searchParams]);
  const [items, setItems] = useState<JobListItem[]>(jobs);
  const [view, setView] = useState<"grid" | "list">("grid");
  const [detailOpen, setDetailOpen] = useState(false);

  useEffect(() => {
    setItems(visibleJobs());
  }, []);

  const desktopPage = queryJobPostings(items, currentSearchParams, 20);
  const mobilePage = queryJobPostings(items, currentSearchParams, 10);
  const chips = appliedChips(currentSearchParams);
  const quickCategories = useMemo(() => topCategories(items), [items]);

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between gap-3">
        <div>
          <h1 className="text-[28px] font-bold tracking-[-0.03em] text-ink">촬영자 모집</h1>
          <p className="mt-1 text-sm text-muted">
            지금 <span className="font-semibold tabular-nums text-ink">{desktopPage.totalItems}</span>건의 공고가 열려 있습니다
          </p>
        </div>
        <Link
          href="/jobs/search"
          className="inline-flex h-10 shrink-0 items-center gap-2 rounded-[10px] border border-line bg-surface px-3 text-sm font-semibold text-ink shadow-card transition-colors hover:border-line-strong hover:bg-page lg:hidden"
        >
          <Filter aria-hidden className="h-4 w-4" />
          필터
        </Link>
      </div>

      <div className="flex items-start gap-3">
        <QuickFilterChips
          param="category"
          options={quickCategories}
          ariaLabel="촬영 분야 빠른 필터"
          className="min-w-0 flex-1"
        />
        <Button
          variant="secondary"
          size="md"
          onClick={() => setDetailOpen((open) => !open)}
          aria-expanded={detailOpen}
          leftIcon={<SlidersHorizontal aria-hidden className="h-4 w-4" />}
          className="hidden shrink-0 !rounded-full lg:inline-flex"
        >
          상세 필터
        </Button>
      </div>

      {detailOpen ? (
        <div className="hidden animate-fade-up lg:block">
          <JobFilterBox searchParams={currentSearchParams} regions={regionOptions(items)} />
        </div>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
        <AppliedFilterChips items={chips} className="flex min-w-0 flex-1 flex-wrap items-center gap-2" />
        <div className="flex shrink-0 items-center gap-2">
          <SortSelect options={JOB_SORT_OPTIONS} defaultValue="recent" />
          <div className="hidden items-center rounded-full bg-page p-1 ring-1 ring-inset ring-line lg:flex">
            <ViewButton active={view === "grid"} label="카드 보기" onClick={() => setView("grid")}>
              <LayoutGrid aria-hidden className="h-4 w-4" />
            </ViewButton>
            <ViewButton active={view === "list"} label="목록 보기" onClick={() => setView("list")}>
              <List aria-hidden className="h-4 w-4" />
            </ViewButton>
          </div>
        </div>
      </div>

      <div className="hidden lg:block">
        {desktopPage.items.length === 0 ? (
          <EmptyState title="조건에 맞는 모집 공고가 없습니다." />
        ) : view === "grid" ? (
          <div className="grid grid-cols-4 items-stretch gap-4">
            {desktopPage.items.map((job, index) => (
              <Reveal key={job.id} delayStep={index % 4} className="h-full">
                <JobCard job={job} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="overflow-hidden rounded-md border border-line bg-surface shadow-card">
            <div
              className={cn(
                "grid gap-3 border-b border-line bg-page px-3 py-3 text-xs font-semibold uppercase tracking-wide text-muted",
                JOB_LIST_GRID_CLASS,
              )}
            >
              <span>회사명</span>
              <span>제목</span>
              <span>분야·장비</span>
              <span>지역</span>
              <span>급여</span>
              <span>경력</span>
              <span>마감</span>
            </div>
            {desktopPage.items.map((job) => (
              <JobRow key={job.id} job={job} />
            ))}
          </div>
        )}
      </div>

      <div className="lg:hidden">
        {mobilePage.items.length === 0 ? (
          <EmptyState title="조건에 맞는 모집 공고가 없습니다." />
        ) : (
          <div className="grid grid-cols-2 items-stretch gap-3">
            {mobilePage.items.map((job) => (
              <JobCard key={job.id} job={job} compact />
            ))}
          </div>
        )}
      </div>

      <div className="pt-2">
        <div className="hidden lg:block">
          <Pagination totalPages={desktopPage.totalPages} currentPage={desktopPage.page} />
        </div>
        <div className="lg:hidden">
          <Pagination totalPages={mobilePage.totalPages} currentPage={mobilePage.page} />
        </div>
      </div>
    </div>
  );
}

function ViewButton({
  active,
  label,
  onClick,
  children,
}: {
  active: boolean;
  label: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "flex h-8 w-9 items-center justify-center rounded-full transition-[background-color,color,box-shadow] duration-200",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1",
        active ? "bg-surface text-ink shadow-card" : "text-muted hover:text-ink",
      )}
    >
      {children}
    </button>
  );
}
