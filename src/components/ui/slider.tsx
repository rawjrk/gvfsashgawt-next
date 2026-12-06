import { cn } from "@/lib/cn";
import { ElementProps } from "@/types/elements";

interface SliderProps extends ElementProps<"input"> {
  label: string;
}

export function Slider({ className, label: title, ...props }: SliderProps) {
  return (
    <label>
      {title}
      <input className={cn("w-full", className)} type="range" {...props} />
    </label>
  );
}
