"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { cn } from "@/components/ui/utils";

interface QuickFilterChipsProps {
  /** 토글할 쿼리 파라미터 이름 (예: category) */
  param: string;
  options: readonly string[];
  ariaLabel: string;
  className?: string;
}

/**
 * 상세 필터를 열지 않고 한 번의 클릭으로 주요 조건을 켜고 끄는 칩 바.
 * 선택 상태는 URL 쿼리에 그대로 반영되므로 공유·뒤로가기와 호환됩니다.
 */
export function QuickFilterChips({ param, options, ariaLabel, className }: QuickFilterChipsProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const selected = new Set(
    searchParams
      .getAll(param)
      .flatMap((value) => value.split(","))
      .filter(Boolean),
  );

  function toggle(option: string) {
    const params = new URLSearchParams(searchParams.toString());
    const next = new Set(selected);
    if (next.has(option)) {
      next.delete(option);
    } else {
      next.add(option);
    }
    params.delete(param);
    for (const value of next) params.append(param, value);
    params.delete("page");
    const query = params.toString();
    router.push(query ? `${pathname}?${query}` : pathname);
  }

  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={cn("no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 md:mx-0 md:flex-wrap md:px-0", className)}
    >
      {options.map((option) => {
        const active = selected.has(option);
        return (
          <button
            key={option}
            type="button"
            aria-pressed={active}
            onClick={() => toggle(option)}
            className={cn(
              "inline-flex h-9 shrink-0 items-center rounded-full border px-3.5 text-[13px] font-medium",
              "transition-[background-color,border-color,color,transform] duration-200 ease-out",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
              active
                ? "border-primary bg-primary text-white shadow-[0_1px_2px_rgba(16,24,40,.08)]"
                : "border-line bg-surface text-ink-soft hover:-translate-y-0.5 hover:border-line-strong hover:bg-page",
            )}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}
