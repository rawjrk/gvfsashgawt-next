"use client";

import { ComponentProps, useMemo } from "react";

import { cn } from "@/lib/cn";
import { formatValue, toDecimalLength } from "@/lib/numeric";

import { Button } from "./button";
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
  locked?: boolean;
  onToggleLocked?: () => void;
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
  locked,
  onToggleLocked,
}: Props) {
  const decimals = toDecimalLength(rangeMax);

  const fromDisplay = formatValue(from, decimals);
  const toDisplay = formatValue(to, decimals);

  return (
    <div
      className={cn(
        "flex flex-col gap-1 text-xl leading-none",
        hasError ? "text-red-500" : "text-foreground",
      )}
    >
      <SpecialSlider
        inverted={true}
        label={`from: ${fromDisplay}`}
        value={from}
        onChange={onFromChangeAction}
        min={rangeMin}
        max={rangeMax}
        disabled={disabled}
        locked={locked}
        onToggleLocked={onToggleLocked}
      />
      <SpecialSlider
        inverted={false}
        label={`..to: ${toDisplay}`}
        value={to}
        onChange={onToChangeAction}
        min={rangeMin}
        max={rangeMax}
        disabled={disabled}
        locked={locked}
        onToggleLocked={onToggleLocked}
      />
    </div>
  );
}

interface SpecialSliderProps extends ComponentProps<typeof Slider> {
  value: number;
  onChange: (value: number) => void;
  locked?: boolean;
  onToggleLocked?: () => void;
}

function SpecialSlider({
  value,
  onChange,
  locked = false,
  onToggleLocked,
  ...props
}: SpecialSliderProps) {
  const increment = () => onChange(value + 1);
  const decrement = () => onChange(value - 1);

  return (
    <Slider value={value} onChange={onChange} {...props}>
      <Button onClick={decrement}>[-]</Button>{" "}
      <Button onClick={increment}>[+]</Button>{" "}
      {!!onToggleLocked && <Button onClick={onToggleLocked}>[L]</Button>}
    </Slider>
  );
}
