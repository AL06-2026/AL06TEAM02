"use client";

import type { ReactNode } from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "./utils";

interface CarouselProps {
  children: ReactNode;
  /** 한 화면에 보일 카드 수 기준의 트랙 클래스. 각 자식에 적용됩니다. */
  itemClassName?: string;
  ariaLabel: string;
  className?: string;
}

/**
 * scroll-snap 기반 가로 캐러셀. 외부 라이브러리 없이 네이티브 스크롤을 사용하므로
 * 터치·트랙패드 제스처가 그대로 동작하고, 스크롤 위치에 따라 화살표가 자동으로 숨겨집니다.
 */
export function Carousel({ children, itemClassName, ariaLabel, className }: CarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(true);

  const sync = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    setAtStart(track.scrollLeft <= 1);
    setAtEnd(track.scrollLeft >= max - 1);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    sync();
    const observer = new ResizeObserver(sync);
    observer.observe(track);
    return () => observer.disconnect();
  }, [sync]);

  function scrollByPage(direction: 1 | -1) {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: direction * Math.round(track.clientWidth * 0.85), behavior: "smooth" });
  }

  const hasOverflow = !(atStart && atEnd);

  return (
    <div className={cn("relative", className)}>
      <div
        ref={trackRef}
        onScroll={sync}
        role="group"
        aria-label={ariaLabel}
        className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-4 pb-1 md:mx-0 md:px-0"
      >
        {Array.isArray(children)
          ? children.map((child, index) => (
              <div key={index} className={cn("snap-start", itemClassName)}>
                {child}
              </div>
            ))
          : children}
      </div>

      {hasOverflow ? (
        <>
          <CarouselButton side="left" hidden={atStart} onClick={() => scrollByPage(-1)} />
          <CarouselButton side="right" hidden={atEnd} onClick={() => scrollByPage(1)} />
        </>
      ) : null}
    </div>
  );
}

function CarouselButton({ side, hidden, onClick }: { side: "left" | "right"; hidden: boolean; onClick: () => void }) {
  const Icon = side === "left" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      aria-label={side === "left" ? "이전 항목 보기" : "다음 항목 보기"}
      tabIndex={hidden ? -1 : 0}
      onClick={onClick}
      className={cn(
        "absolute top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full",
        "border border-line bg-surface/90 text-ink shadow-hover backdrop-blur",
        "transition-[opacity,transform] duration-200 ease-out hover:scale-105 active:scale-95",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
        "lg:flex",
        side === "left" ? "-left-5" : "-right-5",
        hidden && "pointer-events-none opacity-0",
      )}
    >
      <Icon aria-hidden className="h-5 w-5" />
    </button>
  );
}
