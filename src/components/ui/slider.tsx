import { useId } from "react";

import { cn } from "@/lib/cn";
import { ElementProps } from "@/types/elements";

interface SliderProps extends ElementProps<"input"> {
  label: string;
}

export function Slider({ className, label: title, ...props }: SliderProps) {
  const id = useId();

  return (
    <div>
      <label htmlFor={id}>{title}</label>
      <input
        id={id}
        className={cn("w-full", className)}
        type="range"
        {...props}
      />
    </div>
  );
}
