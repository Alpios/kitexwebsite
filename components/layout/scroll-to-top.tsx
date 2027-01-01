"use client";

import * as React from "react";
import { ArrowUp } from "lucide-react";

export function ScrollToTop() {
  const [isVisible, setIsVisible] = React.useState(false);

  React.useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility, { passive: true });
    toggleVisibility();
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    document.getElementById("main-content")?.focus({ preventScroll: true });
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  };

  if (!isVisible) return null;

  return (
    <button
      onClick={scrollToTop}
      type="button"
      className="fixed bottom-6 left-6 max-sm:bottom-[calc(1rem+env(safe-area-inset-bottom))] max-sm:left-[calc(1rem+env(safe-area-inset-left))] z-40 flex items-center justify-center size-12 rounded-sm bg-white text-foreground border border-border-light shadow-md hover:shadow-lg hover:bg-gray-50 active:scale-95 transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2"
      aria-label="Scroll to top of page"
    >
      <ArrowUp className="size-5 text-gray-700" aria-hidden="true" />
    </button>
  );
}
