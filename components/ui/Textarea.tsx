import type { TextareaHTMLAttributes } from "react";
import { cn } from "./utils";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  requiredMark?: boolean;
  error?: string;
  helperText?: string;
}

export function Textarea({
  label,
  requiredMark,
  error,
  helperText,
  className,
  id,
  disabled,
  rows = 5,
  ...props
}: TextareaProps) {
  const textareaId = id ?? props.name;
  const helpId = textareaId ? `${textareaId}-help` : undefined;

  return (
    <label className="block text-sm font-medium text-ink">
      {label ? (
        <span className="mb-1.5 block">
          {label}
          {requiredMark ? <span className="ml-1 text-danger">*</span> : null}
        </span>
      ) : null}
      <textarea
        id={textareaId}
        disabled={disabled}
        rows={rows}
        aria-invalid={Boolean(error)}
        aria-describedby={error || helperText ? helpId : undefined}
        className={cn(
          "w-full resize-y rounded-[10px] border border-line bg-surface px-3 py-2.5 text-sm text-ink placeholder:text-muted",
          "transition-[border-color,box-shadow] duration-200 ease-out hover:border-line-strong",
          "focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/[.12]",
          "disabled:cursor-not-allowed disabled:bg-page disabled:text-muted",
          error && "border-danger focus:border-danger focus:ring-danger/[.12]",
          className,
        )}
        {...props}
      />
      {error || helperText ? (
        <span id={helpId} className={cn("mt-1.5 block text-xs", error ? "text-danger" : "text-muted")}>
          {error ?? helperText}
        </span>
      ) : null}
    </label>
  );
}

