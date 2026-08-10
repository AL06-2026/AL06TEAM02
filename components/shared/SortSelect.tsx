"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { SegmentedControl, Select } from "@/components/ui";

interface SortSelectProps {
  options: readonly { label: string; value: string }[];
  defaultValue?: string;
  label?: string;
}

/**
 * PC에서는 선택지가 한눈에 보이는 세그먼트 컨트롤, 모바일에서는 공간을 아끼는 셀렉트로 전환됩니다.
 */
export function SortSelect({ options, defaultValue = "recent", label = "정렬" }: SortSelectProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const value = searchParams.get("sort") ?? defaultValue;
  const items = options.map((option) => ({ label: option.label, value: option.value }));

  function change(nextValue: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (nextValue === defaultValue) {
      params.delete("sort");
    } else {
      params.set("sort", nextValue);
    }
    params.delete("page");
    const query = params.toString();
    router.push(query ? `${pathname}?${query}` : pathname);
  }

  return (
    <>
      <SegmentedControl
        ariaLabel={label}
        options={items}
        value={value}
        onChange={change}
        className="hidden md:inline-flex"
      />
      <Select
        aria-label={label}
        value={value}
        onChange={(event) => change(event.target.value)}
        options={items}
        className="min-w-[140px] md:hidden"
      />
    </>
  );
}
