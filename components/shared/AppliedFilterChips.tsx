"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Chip } from "@/components/ui";

export interface AppliedFilterChip {
  param: string;
  value: string;
  label: string;
}

interface AppliedFilterChipsProps {
  items: AppliedFilterChip[];
  className?: string;
}

export function AppliedFilterChips({ items, className }: AppliedFilterChipsProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function remove(item: AppliedFilterChip) {
    const params = new URLSearchParams(searchParams.toString());
    const values = params.getAll(item.param).flatMap((value) => value.split(",")).filter(Boolean);
    params.delete(item.param);
    for (const value of values.filter((value) => value !== item.value)) {
      params.append(item.param, value);
    }
    params.delete("page");
    const query = params.toString();
    router.push(query ? `${pathname}?${query}` : pathname);
  }

  function clearAll() {
    const params = new URLSearchParams(searchParams.toString());
    for (const item of items) params.delete(item.param);
    params.delete("page");
    const query = params.toString();
    router.push(query ? `${pathname}?${query}` : pathname);
  }

  if (items.length === 0) return null;

  return (
    <div className={className ?? "flex flex-wrap items-center gap-2"}>
      {items.map((item) => (
        <Chip key={`${item.param}-${item.value}`} label={item.label} onRemove={() => remove(item)} />
      ))}
      {items.length > 1 ? (
        <button
          type="button"
          onClick={clearAll}
          className="h-8 shrink-0 rounded-full px-3 text-[13px] font-semibold text-muted transition-colors hover:bg-page hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          전체 해제
        </button>
      ) : null}
    </div>
  );
}
