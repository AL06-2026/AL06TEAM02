"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { cn } from "./utils";

export interface SegmentedOption {
  label: string;
  value: string;
}

interface SegmentedControlProps {
  options: SegmentedOption[];
  value: string;
  onChange: (value: string) => void;
  ariaLabel: string;
  className?: string;
}

/**
 * 선택 항목을 따라 배경이 미끄러지는 정렬·뷰 전환 컨트롤.
 * 드롭다운보다 선택지가 한눈에 보여 목록 상단 정렬에 적합합니다.
 */
export function SegmentedControl({ options, value, onChange, ariaLabel, className }: SegmentedControlProps) {
  const listRef = useRef<HTMLDivElement>(null);
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const activeIndex = options.findIndex((option) => option.value === value);
    const node = list.children[activeIndex] as HTMLElement | undefined;
    if (!node) return;
    setIndicator({ left: node.offsetLeft, width: node.offsetWidth });
  }, [options, value]);

  return (
    <div
      ref={listRef}
      role="tablist"
      aria-label={ariaLabel}
      className={cn("relative inline-flex items-center rounded-full bg-page p-1 ring-1 ring-inset ring-line", className)}
    >
      <span
        aria-hidden
        style={{ left: indicator.left, width: indicator.width }}
        className="absolute top-1 h-[calc(100%-8px)] rounded-full bg-surface shadow-card transition-[left,width] duration-300 ease-out"
      />
      {options.map((option) => {
        const active = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(option.value)}
            className={cn(
              "relative z-10 h-8 rounded-full px-3.5 text-[13px] font-semibold transition-colors duration-200",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1",
              active ? "text-ink" : "text-muted hover:text-ink",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
