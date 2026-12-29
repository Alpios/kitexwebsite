import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "destructive" | "link";
  size?: "sm" | "md" | "lg" | "icon";
  href?: string;
}

const Button = React.forwardRef<HTMLButtonElement & HTMLAnchorElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", href, ...props }, ref) => {
    const classes = cn(
      "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 cursor-pointer font-sans",
      {
        "bg-primary text-white hover:bg-primary-hover active:bg-blue-700 focus-visible:outline-primary shadow-sm":
          variant === "primary",
        "bg-secondary-bg text-foreground hover:bg-gray-200 active:bg-gray-300 focus-visible:outline-foreground border border-border-light":
          variant === "secondary",
        "bg-transparent text-foreground hover:bg-secondary-bg active:bg-gray-100 border border-border-light focus-visible:outline-foreground":
          variant === "outline",
        "bg-transparent text-foreground hover:bg-secondary-bg active:bg-gray-100 focus-visible:outline-foreground":
          variant === "ghost",
        "bg-red-600 text-white hover:bg-red-700 active:bg-red-800 focus-visible:outline-red-600 shadow-sm":
          variant === "destructive",
        "text-primary underline-offset-4 hover:underline focus-visible:outline-primary bg-transparent p-0 h-auto font-normal":
          variant === "link",
      },
      {
        "h-8 px-3 text-xs rounded-sm": size === "sm",
        "h-10 px-4 rounded-md": size === "md",
        "h-12 px-6 text-base rounded-md": size === "lg",
        "h-10 w-10 rounded-md": size === "icon",
      },
      className
    );

    if (href) {
      return (
        <Link
          href={href}
          className={classes}
          ref={ref as unknown as React.Ref<HTMLAnchorElement>}
          {...(props as unknown as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
        />
      );
    }

    return (
      <button
        className={classes}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
