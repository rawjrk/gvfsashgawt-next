import { useId } from "react";

import { cn } from "@/lib/cn";
import { ElementProps } from "@/types/elements";

interface SliderProps extends Omit<
  ElementProps<"input">,
  "value" | "onChange" | "min" | "max"
> {
  value?: number | string | undefined;
  onChange?: (value: number) => void;
  min?: number;
  max?: number;
  label: string;
  inverted?: boolean;
}

export function Slider({
  children,
  className,
  style,
  label: title,
  inverted = false,
  value,
  onChange,
  min,
  max,
  ...props
}: SliderProps) {
  const id = useId();

  return (
    <div>
      <label htmlFor={id}>{title}</label> {children}
      <input
        id={id}
        className={cn("w-full", className)}
        style={{
          direction: inverted ? "rtl" : "ltr",
          ...style,
        }}
        type="range"
        value={inverted ? invert(value) : value}
        onChange={(event) =>
          onChange?.(inverted ? -event.target.value : +event.target.value)
        }
        min={inverted ? invert(max) : min}
        max={inverted ? invert(min) : max}
        {...props}
      />
    </div>
  );
}

const invert = (n: string | number | undefined) =>
  n !== undefined ? -n : undefined;
