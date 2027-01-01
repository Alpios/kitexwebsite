import * as React from "react";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { Container } from "./container";
import { cn } from "@/lib/utils";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface PageHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  description?: string;
  breadcrumbs?: BreadcrumbItem[];
}

export function PageHeader({
  className,
  title,
  description,
  breadcrumbs = [],
  ...props
}: PageHeaderProps) {
  return (
    <div
      className={cn(
        "bg-secondary-bg border-b border-border-light py-7 sm:py-12 md:py-16 text-foreground font-sans",
        className
      )}
      {...props}
    >
      <Container className="flex flex-col gap-2 sm:gap-4">
        {/* Breadcrumbs */}
        <nav className="flex flex-wrap items-center gap-1.5 text-xs text-gray-500" aria-label="Breadcrumb">
          <Link
            href="/"
            className="flex items-center gap-1 max-sm:min-h-11 max-sm:min-w-11 max-sm:justify-center hover:text-primary transition-colors focus-visible:outline-2"
          >
            <Home className="size-3.5" />
            <span className="sr-only">Home</span>
          </Link>
          {breadcrumbs.length > 0 && <ChevronRight className="size-3.5 text-gray-400" />}
          {breadcrumbs.map((item, idx) => {
            const isLast = idx === breadcrumbs.length - 1;
            return (
              <React.Fragment key={idx}>
                {isLast || !item.href ? (
                  <span className="font-semibold text-gray-800" aria-current="page">
                    {item.label}
                  </span>
                ) : (
                  <Link
                    href={item.href}
                    className="max-sm:inline-flex max-sm:min-h-11 max-sm:items-center hover:text-primary transition-colors focus-visible:outline-2"
                  >
                    {item.label}
                  </Link>
                )}
                {!isLast && <ChevronRight className="size-3.5 text-gray-400" />}
              </React.Fragment>
            );
          })}
        </nav>

        {/* Title & Description */}
        <div className="max-w-3xl">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-foreground">
            {title}
          </h1>
          {description && (
            <p className="mt-2 sm:mt-3 text-base md:text-lg text-gray-500 leading-relaxed">
              {description}
            </p>
          )}
        </div>
      </Container>
    </div>
  );
}
