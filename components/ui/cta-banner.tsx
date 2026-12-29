import * as React from "react";
import { Container } from "./container";
import { Button } from "./button";
import { cn } from "@/lib/utils";

export interface CTABannerProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  description: string;
  btnText?: string;
  btnHref?: string;
  variant?: "primary" | "secondary" | "dark";
}

export function CTABanner({
  className,
  title,
  description,
  btnText = "Request Quote",
  btnHref = "/request-quote",
  variant = "primary",
  ...props
}: CTABannerProps) {
  return (
    <div
      className={cn(
        "py-12 md:py-16 border-y font-sans",
        {
          "bg-primary text-white border-blue-600": variant === "primary",
          "bg-secondary-bg text-foreground border-border-light": variant === "secondary",
          "bg-gray-900 text-white border-gray-800": variant === "dark",
        },
        className
      )}
      {...props}
    >
      <Container className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div className="max-w-3xl">
          <h3 className="text-xl md:text-2xl font-bold tracking-tight mb-2">
            {title}
          </h3>
          <p
            className={cn(
              "text-sm md:text-base leading-relaxed",
              variant === "primary" ? "text-blue-100" : "text-gray-500",
              variant === "dark" && "text-gray-400"
            )}
          >
            {description}
          </p>
        </div>
        <div className="shrink-0">
          <Button
            variant={variant === "primary" ? "secondary" : "primary"}
            size="lg"
            href={btnHref}
            className="w-full md:w-auto"
          >
            {btnText}
          </Button>
        </div>
      </Container>
    </div>
  );
}
