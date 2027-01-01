"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { COMPANY, getWhatsAppLink } from "@/constants/company";

interface WhatsAppButtonProps {
  customMessage?: string;
  className?: string;
}

export function WhatsAppButton({
  customMessage,
  className,
}: WhatsAppButtonProps) {
  const [isVisible, setIsVisible] = React.useState(false);

  React.useEffect(() => {
    // Show after 1 second of page load
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const whatsappUrl = getWhatsAppLink(customMessage);

  if (!isVisible) return null;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "fixed bottom-6 right-6 max-sm:bottom-[calc(1rem+env(safe-area-inset-bottom))] max-sm:right-[calc(1rem+env(safe-area-inset-right))] z-40 flex items-center justify-center size-12 sm:size-14 rounded-full bg-whatsapp text-white shadow-lg hover:shadow-xl hover:bg-whatsapp-hover motion-safe:active:scale-95 transition-colors duration-300 group focus-visible:outline-2 focus-visible:outline-offset-4",
        className
      )}
      aria-label={`Chat with ${COMPANY.name} on WhatsApp`}
    >
      {/* WhatsApp SVG Icon */}
      <svg
        className="size-6 sm:size-7 fill-current motion-safe:group-hover:scale-110 transition-transform duration-300"
        aria-hidden="true"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.73-1.45L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.965C16.528 1.977 14.053.953 11.428.951 5.992.951 1.566 5.323 1.56 10.756c-.001 1.674.452 3.3 1.311 4.755L1.875 21.03l5.526-1.449c1.422.776 2.923 1.185 4.453 1.185v-.002zm10.163-7.425c-.278-.139-1.643-.81-1.9-.904-.256-.093-.443-.139-.63.14-.187.279-.724.904-.887 1.09-.162.186-.326.21-.603.07-.278-.14-1.173-.432-2.234-1.378-.826-.736-1.383-1.645-1.545-1.924-.162-.279-.017-.43.122-.569.124-.125.278-.326.417-.489.14-.162.186-.279.278-.465.093-.186.046-.349-.023-.489-.069-.139-.63-1.517-.862-2.075-.227-.547-.457-.473-.63-.482-.162-.008-.349-.01-.536-.01-.187 0-.49.07-.747.349-.256.279-.979.957-.979 2.334 0 1.378 1.002 2.709 1.142 2.895.14.186 1.972 3.01 4.777 4.218.667.288 1.188.46 1.594.59.67.214 1.28.184 1.762.112.536-.08 1.643-.67 1.877-1.319.234-.648.234-1.205.163-1.319-.07-.113-.256-.184-.536-.325z" />
      </svg>
      {/* Tooltip display on hover */}
      <span className="absolute right-16 bg-gray-900 text-white text-xs font-semibold px-3 py-1.5 rounded-sm shadow-md whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-200">
        WhatsApp
      </span>
    </a>
  );
}
