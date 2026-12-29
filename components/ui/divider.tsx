import * as React from "react";
import { cn } from "@/lib/utils";

export interface DividerProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: "horizontal" | "vertical";
  variant?: "solid" | "dashed";
}

export function Divider({
  className,
  orientation = "horizontal",
  variant = "solid",
  ...props
}: DividerProps) {
  return (
    <div
      className={cn(
        "bg-border-light shrink-0",
        orientation === "horizontal" ? "h-[1px] w-full" : "w-[1px] h-full",
        variant === "dashed" && (orientation === "horizontal" ? "border-t border-dashed border-border-light bg-transparent h-0" : "border-l border-dashed border-border-light bg-transparent w-0"),
        className
      )}
      {...props}
    />
  );
}
