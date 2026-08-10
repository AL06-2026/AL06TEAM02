import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Loader2 } from "lucide-react";
import { cn } from "./utils";

export type ButtonVariant = "primary" | "secondary" | "outline" | "danger" | "kakao" | "ghost";
export type ButtonSize = "sm" | "md" | "lg" | "bar";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  /** 아이콘만 있는 정사각 버튼. 좌우 패딩을 제거하고 아이콘을 가운데 정렬합니다. aria-label 필수. */
  iconOnly?: boolean;
}

const variantClass: Record<ButtonVariant, string> = {
  primary:
    "border-primary bg-primary text-white shadow-[0_1px_2px_rgba(16,24,40,.08)] hover:bg-primary-dark hover:border-primary-dark active:bg-primary-dark",
  secondary:
    "border-line-strong bg-surface text-ink shadow-[0_1px_2px_rgba(16,24,40,.04)] hover:border-line-strong hover:bg-page active:bg-line",
  outline: "border-primary bg-transparent text-primary hover:bg-primary-soft active:bg-primary-soft",
  danger:
    "border-danger bg-danger text-white shadow-[0_1px_2px_rgba(16,24,40,.08)] hover:bg-[#B42318] hover:border-[#B42318] active:bg-[#912018]",
  kakao: "border-[#FEE500] bg-[#FEE500] text-[#191919] hover:bg-[#f4dc00] active:bg-[#e8d000]",
  ghost: "border-transparent bg-transparent text-muted hover:bg-page hover:text-ink active:bg-line",
};

const sizeClass: Record<ButtonSize, string> = {
  sm: "h-8 rounded-[8px] px-3 text-[13px]",
  md: "h-10 rounded-[10px] px-4 text-sm",
  lg: "h-11 rounded-[10px] px-5 text-sm",
  bar: "h-[52px] rounded-[12px] px-5 text-base",
};

const iconOnlySizeClass: Record<ButtonSize, string> = {
  sm: "h-8 w-8 rounded-[8px] px-0 text-[13px]",
  md: "h-10 w-10 rounded-[10px] px-0 text-sm",
  lg: "h-11 w-11 rounded-[10px] px-0 text-sm",
  bar: "h-[52px] w-[52px] rounded-[12px] px-0 text-base",
};

export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  disabled,
  leftIcon,
  rightIcon,
  iconOnly = false,
  className,
  children,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={cn(
        "inline-flex shrink-0 items-center justify-center border font-semibold",
        iconOnly ? "gap-0" : "gap-2",
        "transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-out",
        "active:scale-[.985]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70 focus-visible:ring-offset-2",
        "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-45",
        iconOnly ? iconOnlySizeClass[size] : sizeClass[size],
        variantClass[variant],
        className,
      )}
      {...props}
    >
      {loading ? (
        <Loader2 aria-hidden className="h-4 w-4 shrink-0 animate-spin" />
      ) : leftIcon ? (
        <span className="inline-flex shrink-0 items-center">{leftIcon}</span>
      ) : null}
      <span className={cn(iconOnly ? "contents" : "min-w-0")}>{children}</span>
      {rightIcon ? <span className="inline-flex shrink-0 items-center">{rightIcon}</span> : null}
    </button>
  );
}
