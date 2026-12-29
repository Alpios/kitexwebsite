import * as React from "react";
import { cn } from "@/lib/utils";

export interface IconWrapperProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "primary" | "secondary" | "outline" | "white";
  size?: "sm" | "md" | "lg";
}

export function IconWrapper({
  className,
  variant = "primary",
  size = "md",
  ...props
}: IconWrapperProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center justify-center shrink-0 rounded-sm font-sans",
        {
          "bg-blue-50 text-primary border border-blue-100": variant === "primary",
          "bg-secondary-bg text-foreground border border-border-light": variant === "secondary",
          "bg-transparent text-foreground border border-border-light": variant === "outline",
          "bg-white text-primary shadow-sm border border-border-light": variant === "white",
        },
        {
          "size-8 p-1.5": size === "sm",
          "size-12 p-2.5": size === "md",
          "size-16 p-4": size === "lg",
        },
        className
      )}
      {...props}
    />
  );
}
