"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { LogOut, Search, UserRound } from "lucide-react";
import { Button, Input, SmartImage } from "@/components/ui";
import { cn } from "@/components/ui/utils";
import { useAuth } from "@/lib/auth-context";
import { isActivePath, mainNavItems } from "./navigation";

const roleName = {
  guest: "비회원",
  personal: "홍O민님",
  "company-unverified": "CLIPBee 스튜디오님",
  "company-verified": "CLIPBee 스튜디오님",
  admin: "관리자님",
};

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { role, resetAuth } = useAuth();
  const [query, setQuery] = useState("");

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      router.push(`/search?q=${encodeURIComponent(trimmed)}`);
    }
  }

  return (
    <header className="sticky top-0 z-sticky border-b border-line bg-surface/85 backdrop-blur-md supports-[backdrop-filter]:bg-surface/75">
      <div className="mx-auto flex h-[68px] max-w-[1180px] items-center gap-6 px-4">
        <Link
          href="/"
          aria-label="CLIPBee 홈"
          className="inline-flex shrink-0 items-center rounded-[10px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          <SmartImage
            src="/images/brand/clipbee-logo.png"
            alt="CLIPBee"
            width={231}
            height={53}
            priority
            className="h-7 w-auto object-contain"
          />
        </Link>

        <nav aria-label="주 메뉴" className="flex min-w-0 flex-1 items-center gap-1">
          {mainNavItems.map((item) => {
            const active = isActivePath(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative flex h-[68px] shrink-0 items-center px-3 text-[14.5px] font-semibold",
                  "transition-colors duration-200 ease-out",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary",
                  active ? "text-primary" : "text-ink-soft hover:text-ink",
                )}
              >
                {item.label}
                {active ? (
                  <span aria-hidden className="absolute inset-x-3 bottom-0 h-[2.5px] rounded-full bg-primary" />
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <form onSubmit={submitSearch} className="hidden items-center xl:flex">
            <Input
              aria-label="통합 검색"
              search
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onClear={() => setQuery("")}
              placeholder="검색"
              className="h-10 w-[180px] !rounded-full bg-page"
            />
          </form>

          <Link
            href="/search"
            aria-label="검색"
            className="flex h-10 w-10 items-center justify-center rounded-full text-ink-soft transition-colors hover:bg-page hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 xl:hidden"
          >
            <Search aria-hidden className="h-[18px] w-[18px]" />
          </Link>

          {role === "admin" ? (
            <Link
              href="/admin"
              className="hidden h-10 items-center rounded-full px-3 text-[13.5px] font-semibold text-primary transition-colors hover:bg-primary-soft lg:inline-flex"
            >
              관리자
            </Link>
          ) : null}

          {role === "guest" ? (
            <Button size="md" className="!rounded-full px-5" onClick={() => router.push("/login")}>
              로그인
            </Button>
          ) : (
            <div className="flex items-center gap-1">
              <Link
                href="/mypage"
                className="inline-flex h-10 items-center gap-1.5 rounded-full bg-page px-3 text-[13.5px] font-semibold text-ink ring-1 ring-inset ring-line transition-colors hover:bg-line/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                <UserRound aria-hidden className="h-4 w-4 text-muted" />
                <span className="max-w-[120px] truncate">{roleName[role]}</span>
              </Link>
              <button
                type="button"
                aria-label="로그아웃"
                onClick={resetAuth}
                className="flex h-10 w-10 items-center justify-center rounded-full text-muted transition-colors hover:bg-page hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                <LogOut aria-hidden className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
