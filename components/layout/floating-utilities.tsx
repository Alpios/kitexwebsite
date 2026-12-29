"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ScrollToTop } from "./scroll-to-top";
import { WhatsAppButton } from "./whatsapp-button";

export function FloatingUtilities() {
  const pathname = usePathname();
  const [overlapsContent, setOverlapsContent] = useState(false);

  useEffect(() => {
    const visibleSections = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visibleSections.add(entry.target);
        else visibleSections.delete(entry.target);
      }
      setOverlapsContent(visibleSections.size > 0);
    }, { rootMargin: "0px 0px 24px 0px" });

    document.querySelectorAll("[data-clear-floating-controls]").forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, [pathname]);

  return (
    <div hidden={overlapsContent}>
      <WhatsAppButton />
      <ScrollToTop />
    </div>
  );
}
