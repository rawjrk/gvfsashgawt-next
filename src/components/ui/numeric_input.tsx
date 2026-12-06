"use client";

import { useState } from "react";

import { cn } from "@/lib/cn";
import { formatPadded, sanitizeNumeric, toDecimalLength } from "@/lib/numeric";
import { ElementProps } from "@/types/elements";

const MIN_PADDED_LENGTH = 5;

interface NumericInputProps
  extends Omit<ElementProps<"input">, "value" | "onChange" | "min" | "max"> {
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

  const [draft, setDraft] = useState<string | null>(null);

  const isEditing = draft !== null;

  const parsed = isEditing ? Number(draft) : value;

  const isValid =
    draft !== "" && Number.isInteger(parsed) && parsed >= min && parsed <= max;

  const commit = () => {
    if (isEditing && isValid && parsed !== value) {
      onChange(parsed);
    }
    setDraft(null);
  };

  return (
    <input
      type="text"
      inputMode="numeric"
      autoComplete="off"
      value={draft ?? toFormatted(value)}
      onChange={(event) =>
        setDraft(sanitizeNumeric(event.target.value, min < 0))
      }
      onBlur={commit}
      onKeyDown={(event) => {
        if (event.key === "Enter") commit();
        if (event.key === "Escape") setDraft(null);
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
