"use client";

import { useMemo } from "react";

import { cn } from "@/lib/cn";

import { Slider } from "./slider";

type Props = {
  from: number;
  to: number;
  onFromChangeAction: (from: number) => void;
  onToChangeAction: (to: number) => void;
  rangeMin: number;
  rangeMax: number;
  hasError?: boolean;
  disabled?: boolean;
};

export function DoubleSlider({
  from,
  to,
  onFromChangeAction,
  onToChangeAction,
  rangeMin,
  rangeMax,
  hasError = false,
  disabled = false,
}: Props) {
  const maxDecimalLength = useMemo(() => {
    return Math.floor(Math.log10(rangeMax || 1)) + 1;
  }, [rangeMax]);

  const fromDisplay = useMemo(
    () => from.toString().padStart(maxDecimalLength, "0"),
    [from, maxDecimalLength],
  );

  const toDisplay = useMemo(
    () => to.toString().padStart(maxDecimalLength, "0"),
    [to, maxDecimalLength],
  );

  return (
    <div
      className={cn(
        "flex flex-col gap-1 text-xl leading-none",
        hasError ? "text-red-500" : "text-foreground",
      )}
    >
      <Slider
        inverted={true}
        label={`from: ${fromDisplay}`}
        value={from}
        onChange={onFromChangeAction}
        min={rangeMin}
        max={rangeMax}
        disabled={disabled}
      />
      <Slider
        inverted={false}
        label={`..to: ${toDisplay}`}
        value={to}
        onChange={onToChangeAction}
        min={rangeMin}
        max={rangeMax}
        disabled={disabled}
      />
    </div>
  );
}
