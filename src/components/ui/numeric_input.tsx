"use client";

import { useValidated } from "@/hooks/use_validated";
import { cn } from "@/lib/cn";
import { formatPadded, sanitizeNumeric, toDecimalLength } from "@/lib/numeric";
import { ElementProps } from "@/types/elements";

const MIN_PADDED_LENGTH = 5;

interface NumericInputProps extends Omit<
  ElementProps<"input">,
  "value" | "onChange" | "min" | "max"
> {
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
}

export function NumericInput({
  value,
  onChange,
  min,
  max,
  className,
  style,
  ...props
}: NumericInputProps) {
  const decimals = Math.max(MIN_PADDED_LENGTH, toDecimalLength(max));

  const toFormatted = (value: number) => formatPadded(value, decimals);
  const charWidth = decimals + 2;

  const { setDraft, isValid, formatted, commit, revert } = useValidated({
    value,
    onChange,
    validate: (value: number) =>
      Number.isInteger(value) && value >= min && value <= max,
    toParsed: (draft) => Number(draft),
    toFormatted,
  });

  return (
    <input
      type="text"
      inputMode="numeric"
      autoComplete="off"
      value={formatted}
      onChange={(event) =>
        setDraft(sanitizeNumeric(event.target.value, min < 0))
      }
      onBlur={commit}
      onKeyDown={(event) => {
        if (event.key === "Enter") commit();
        if (event.key === "Escape") revert();
      }}
      aria-invalid={!isValid}
      title={`${min}–${max}`}
      className={cn(
        "border text-center tabular-nums",
        isValid ? "border-transparent" : "border-red-500 text-red-500",
        className,
      )}
      style={{
        width: `${charWidth}ch`,
        ...style,
      }}
      {...props}
    />
  );
}
