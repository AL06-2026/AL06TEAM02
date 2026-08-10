import type { InputHTMLAttributes, ReactNode } from "react";
import { cn } from "./utils";

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: ReactNode;
  helperText?: string;
}

export function Checkbox({ label, helperText, className, id, ...props }: CheckboxProps) {
  const checkboxId = id ?? props.name;

  return (
    <label className={cn("flex cursor-pointer items-start gap-2 text-sm text-ink", className)}>
      <input
        id={checkboxId}
        type="checkbox"
        className="mt-0.5 h-[18px] w-[18px] rounded-[5px] border-line-strong text-primary transition focus:ring-4 focus:ring-primary/[.12] focus:ring-offset-0"
        {...props}
      />
      <span>
        <span className="block">{label}</span>
        {helperText ? <span className="mt-0.5 block text-xs text-muted">{helperText}</span> : null}
      </span>
    </label>
  );
}

