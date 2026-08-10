import type { HTMLAttributes } from "react";
import { cn } from "./utils";

export type BadgeTone = "accent" | "success" | "warning" | "danger" | "primary" | "muted";

export type BadgeLabel =
  | "프리미엄"
  | "추천"
  | "채용시"
  | "채용시까지"
  | "상시채용"
  | "인증완료"
  | "활동가능"
  | "심사중"
  | "검수중"
  | "공지"
  | "만료예정"
  | "마감"
  | "반려"
  | "신규"
  | "경력무관"
  | string;

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  label: BadgeLabel;
  tone?: BadgeTone;
}

const statusTone: Record<string, BadgeTone> = {
  프리미엄: "accent",
  추천: "accent",
  채용시: "success",
  채용시까지: "success",
  상시채용: "success",
  인증완료: "success",
  활동가능: "success",
  심사중: "warning",
  검수중: "warning",
  공지: "warning",
  만료예정: "warning",
  마감: "danger",
  반려: "danger",
  신규: "primary",
  경력무관: "muted",
};

const toneClass: Record<BadgeTone, string> = {
  accent: "bg-accent text-ink ring-black/10",
  success: "bg-success-soft text-success ring-success/15",
  warning: "bg-warning-soft text-warning ring-warning/15",
  danger: "bg-danger-soft text-danger ring-danger/15",
  primary: "bg-primary-soft text-primary ring-primary/15",
  muted: "bg-page text-muted ring-line-strong/70",
};

export function Badge({ label, tone, className, ...props }: BadgeProps) {
  const resolvedTone = tone ?? statusTone[label] ?? "muted";

  return (
    <span
      className={cn(
        "inline-flex max-w-full items-center rounded-full px-2.5 py-0.5 text-[11.5px] font-semibold leading-5",
        "whitespace-nowrap ring-1 ring-inset",
        toneClass[resolvedTone],
        className,
      )}
      {...props}
    >
      {label}
    </span>
  );
}

export function BadgeList({ labels, max = 4 }: { labels: BadgeLabel[]; max?: number }) {
  // 분야·장비 목록은 서로 다른 필드에서 합쳐지므로 같은 값이 중복될 수 있습니다.
  // 중복을 걸러야 배지가 두 번 노출되지 않고 React key 충돌도 생기지 않습니다.
  const unique = Array.from(new Set(labels));
  const visible = unique.slice(0, max);
  const rest = unique.length - visible.length;

  return (
    <div className="flex min-w-0 flex-wrap items-center gap-1.5">
      {visible.map((label) => (
        <Badge key={label} label={label} />
      ))}
      {rest > 0 ? <Badge label={`+${rest}`} tone="muted" /> : null}
    </div>
  );
}

