"use client";

import { ComponentProps, useMemo } from "react";

import { cn } from "@/lib/cn";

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
