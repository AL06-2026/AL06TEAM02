import type { ReactNode } from "react";

interface StickyActionBarProps {
  iconAction?: ReactNode;
  primaryAction: ReactNode;
}

export function StickyActionBar({ iconAction, primaryAction }: StickyActionBarProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-sticky flex min-h-[52px] gap-2 border-t border-line bg-surface/95 p-2.5 shadow-[0_-4px_16px_-8px_rgba(16,24,40,.16)] backdrop-blur-md pb-[max(0.625rem,env(safe-area-inset-bottom))] lg:hidden">
      {iconAction}
      <div className="min-w-0 flex-1">{primaryAction}</div>
    </div>
  );
}

