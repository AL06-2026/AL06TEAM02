"use client";

import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { cn } from "./utils";

interface RevealProps {
  children: ReactNode;
  /** 뒤따르는 요소일수록 늦게 등장시켜 계단식 효과를 만듭니다. 0~6 권장. */
  delayStep?: number;
  className?: string;
}

/**
 * 뷰포트에 들어올 때 한 번만 페이드업으로 나타납니다.
 * prefers-reduced-motion 사용자는 globals.css에서 트랜지션이 제거되어 즉시 표시됩니다.
 */
export function Reveal({ children, delayStep = 0, className }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );

    observer.observe(node);

    // 안전장치: 인쇄·전체 페이지 캡처처럼 관찰자가 발화하지 않는 상황에서도
    // 콘텐츠가 영영 숨겨지지 않도록 일정 시간 뒤 강제로 표시합니다.
    const fallback = window.setTimeout(() => {
      setShown(true);
      observer.disconnect();
    }, 2000);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
    };
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${Math.min(delayStep, 6) * 60}ms` }}
      className={cn(
        "transition-[opacity,transform] duration-500 ease-out",
        shown ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0",
        className,
      )}
    >
      {children}
    </div>
  );
}
