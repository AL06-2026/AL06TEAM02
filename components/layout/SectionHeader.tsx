import type { ReactNode } from "react";
import Link from "next/link";

interface SectionHeaderProps {
  title: string;
  href?: string;
  action?: ReactNode;
}

export function SectionHeader({ title, href, action }: SectionHeaderProps) {
  return (
    <div className="mb-5 flex items-center justify-between gap-4">
      <h2 className="text-[23px] font-bold tracking-[-0.022em] text-ink max-md:text-[19px]">{title}</h2>
      {href ? (
        <Link
          href={href}
          className="group inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-[13px] font-semibold text-muted transition-colors hover:bg-page hover:text-ink"
        >
          더보기
          <span aria-hidden className="transition-transform duration-200 ease-out group-hover:translate-x-0.5">
            →
          </span>
        </Link>
      ) : (
        action
      )}
    </div>
  );
}

