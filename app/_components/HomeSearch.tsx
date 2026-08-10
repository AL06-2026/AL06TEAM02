"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { Search } from "lucide-react";
import { cn } from "@/components/ui/utils";

const popularKeywords = [
  { label: "웨딩", href: "/jobs?category=%EC%9B%A8%EB%94%A9" },
  { label: "유튜브/채널 촬영", href: "/jobs?category=%EC%9C%A0%ED%8A%9C%EB%B8%8C%2F%EC%B1%84%EB%84%90%20%EC%B4%AC%EC%98%81" },
  { label: "브랜드/광고 촬영", href: "/jobs?category=%EB%B8%8C%EB%9E%9C%EB%93%9C%2F%EA%B4%91%EA%B3%A0%20%EC%B4%AC%EC%98%81" },
  { label: "드론", href: "/jobs?category=%EB%93%9C%EB%A1%A0" },
  { label: "라이브/스트리밍", href: "/jobs?category=%EB%9D%BC%EC%9D%B4%EB%B8%8C%2F%EC%8A%A4%ED%8A%B8%EB%A6%AC%EB%B0%8D" },
];

export function HomeSearch() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = query.trim();
    router.push(trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : "/jobs");
  }

  return (
    <div>
      <form onSubmit={submit} role="search">
        <div
          className={cn(
            "flex items-center gap-2 rounded-full border bg-surface pl-5 pr-2",
            "transition-[box-shadow,border-color,transform] duration-300 ease-out",
            focused
              ? "border-primary shadow-hover ring-4 ring-primary/[.10]"
              : "border-line shadow-card hover:border-line-strong hover:shadow-hover",
          )}
        >
          <Search aria-hidden className="h-5 w-5 shrink-0 text-muted" />
          <input
            type="search"
            aria-label="촬영자·편집자·공고 통합 검색"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder="어떤 촬영이 필요하세요?"
            className="h-14 min-w-0 flex-1 bg-transparent text-[15px] text-ink outline-none placeholder:text-muted"
          />
          <button
            type="submit"
            className={cn(
              "h-11 shrink-0 rounded-full bg-primary px-6 text-sm font-semibold text-white",
              "transition-[background-color,transform] duration-200 ease-out hover:bg-primary-dark active:scale-95",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
            )}
          >
            검색
          </button>
        </div>
      </form>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="text-[13px] font-semibold text-muted">인기</span>
        {popularKeywords.map((keyword) => (
          <Link
            key={keyword.label}
            href={keyword.href}
            className={cn(
              "inline-flex h-8 items-center rounded-full border border-line bg-surface px-3.5 text-[13px] font-medium text-ink-soft",
              "transition-[background-color,border-color,color,transform] duration-200 ease-out",
              "hover:-translate-y-0.5 hover:border-primary hover:bg-primary-soft hover:text-primary",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
            )}
          >
            {keyword.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
