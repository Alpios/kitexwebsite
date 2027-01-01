import * as React from "react";
import { cn } from "@/lib/utils";

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  variant?: "default" | "secondary" | "dark";
  padding?: "none" | "sm" | "md" | "lg" | "xl";
}

export function Section({
  className,
  variant = "default",
  padding = "md",
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(
        "w-full overflow-hidden",
        {
          "bg-background text-foreground": variant === "default",
          "bg-secondary-bg text-foreground border-y border-border-light": variant === "secondary",
          "bg-gray-900 text-white": variant === "dark",
        },
        {
          "py-0": padding === "none",
          "py-8 md:py-12": padding === "sm",
          "py-9 sm:py-12 md:py-20": padding === "md",
          "py-11 sm:py-16 md:py-24": padding === "lg",
          "py-24 md:py-32": padding === "xl",
        },
        className
      )}
      {...props}
    />
  );
}
