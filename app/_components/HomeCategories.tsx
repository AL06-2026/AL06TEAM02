import Link from "next/link";
import { Heart, LayoutGrid, Megaphone, Mic, Package, Plane, Radio, Smartphone, Users, Youtube } from "lucide-react";

const categories = [
  { label: "웨딩", icon: Heart, param: "웨딩" },
  { label: "유튜브", icon: Youtube, param: "유튜브/채널 촬영" },
  { label: "브랜드·광고", icon: Megaphone, param: "브랜드/광고 촬영" },
  { label: "숏폼", icon: Smartphone, param: "숏폼/Reels/TikTok" },
  { label: "행사", icon: Users, param: "행사/컨퍼런스" },
  { label: "제품·커머스", icon: Package, param: "제품/커머스" },
  { label: "드론", icon: Plane, param: "드론" },
  { label: "라이브", icon: Radio, param: "라이브/스트리밍" },
  { label: "인터뷰·다큐", icon: Mic, param: "인터뷰/다큐" },
];

export function HomeCategories() {
  return (
    <nav aria-label="촬영 분야 바로가기">
      <ul className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:grid md:grid-cols-10 md:gap-3 md:overflow-visible md:px-0">
        {categories.map((category) => {
          const Icon = category.icon;
          return (
            <li key={category.label} className="shrink-0">
              <Link
                href={`/jobs?category=${encodeURIComponent(category.param)}`}
                className="group flex w-[76px] flex-col items-center gap-2 rounded-md py-2 md:w-full"
              >
                <span
                  className="flex h-14 w-14 items-center justify-center rounded-[18px] bg-surface text-muted shadow-card ring-1 ring-inset ring-line transition-[transform,box-shadow,color,background-color] duration-300 ease-out group-hover:-translate-y-1 group-hover:bg-primary-soft group-hover:text-primary group-hover:shadow-hover group-hover:ring-primary/25"
                >
                  <Icon aria-hidden className="h-6 w-6" />
                </span>
                <span className="w-full truncate text-center text-xs font-medium text-ink-soft transition-colors group-hover:text-primary">
                  {category.label}
                </span>
              </Link>
            </li>
          );
        })}
        <li className="shrink-0">
          <Link href="/jobs/search" className="group flex w-[76px] flex-col items-center gap-2 rounded-md py-2 md:w-full">
            <span className="flex h-14 w-14 items-center justify-center rounded-[18px] bg-page text-muted ring-1 ring-inset ring-line transition-[transform,box-shadow,color] duration-300 ease-out group-hover:-translate-y-1 group-hover:text-ink group-hover:shadow-hover">
              <LayoutGrid aria-hidden className="h-6 w-6" />
            </span>
            <span className="w-full truncate text-center text-xs font-medium text-ink-soft transition-colors group-hover:text-ink">
              전체보기
            </span>
          </Link>
        </li>
      </ul>
    </nav>
  );
}
