import * as React from "react";
import { cn } from "@/lib/utils";

export interface SectionHeadingProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  subtitle?: string;
  tag?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  className,
  title,
  subtitle,
  tag,
  align = "center",
  ...props
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col mb-10 md:mb-14 max-w-3xl",
        align === "center" ? "mx-auto text-center items-center" : "text-left items-start",
        className
      )}
      {...props}
    >
      {tag && (
        <span className="text-xs font-bold tracking-wider uppercase text-primary mb-3 block">
          {tag}
        </span>
      )}
      <h2 className="text-2xl md:text-4xl font-bold tracking-tight text-foreground mb-4 leading-tight font-sans">
        {title}
      </h2>
      {align === "left" ? (
        <div className="w-12 h-1 bg-primary rounded-sm mb-4" />
      ) : (
        <div className="w-12 h-1 bg-primary rounded-sm mb-4" />
      )}
      {subtitle && (
        <p className="text-base md:text-lg text-gray-500 font-normal leading-relaxed font-sans max-w-2xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}
