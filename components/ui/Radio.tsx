import type { InputHTMLAttributes, ReactNode } from "react";
import { cn } from "./utils";

interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: ReactNode;
  helperText?: string;
  card?: boolean;
}

export function Radio({ label, helperText, card = false, className, id, checked, ...props }: RadioProps) {
  const radioId = id ?? `${props.name}-${props.value}`;

  return (
    <label
      className={cn(
        "flex cursor-pointer items-start gap-2 text-sm text-ink",
        card && "rounded-md border border-line bg-surface p-3.5 shadow-card transition-[border-color,box-shadow,background-color] duration-200 ease-out hover:border-line-strong hover:shadow-hover",
        card && checked && "border-primary bg-primary-soft ring-1 ring-inset ring-primary/25 hover:border-primary",
        className,
      )}
    >
      <input
        id={radioId}
        type="radio"
        checked={checked}
        className="mt-0.5 h-[18px] w-[18px] border-line-strong text-primary transition focus:ring-4 focus:ring-primary/[.12] focus:ring-offset-0"
        {...props}
      />
      <span>
        <span className="block font-medium">{label}</span>
        {helperText ? <span className="mt-0.5 block text-xs text-muted">{helperText}</span> : null}
      </span>
    </label>
  );
}

