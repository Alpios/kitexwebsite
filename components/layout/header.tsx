"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight } from "lucide-react";
import { Container } from "../ui/container";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";
import { getWhatsAppLink } from "@/constants/company";

const navigationLinks = [
  { label: "Products", href: "/products" },
  { label: "About", href: "/about" },
  { label: "Brands", href: "/brands" },
  { label: "Services", href: "/services", mobileOnly: true },
  { label: "Contact", href: "/contact" },
];

const wordmark = (
  <span className="flex items-center font-sans tracking-tight">
    <span className="text-2xl font-black text-primary tracking-tight">KITEX</span>{" "}
    <span className="text-2xl font-semibold text-foreground ml-1">TRADING</span>
  </span>
);

export function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const menu = React.useRef<HTMLDialogElement>(null);
  const trigger = React.useRef<HTMLButtonElement>(null);
  const closeButton = React.useRef<HTMLButtonElement>(null);

  // Monitor scroll to add shadow/border
  React.useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    // Initial check
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  React.useEffect(() => {
    if (!isMobileMenuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const desktop = window.matchMedia("(min-width: 64rem)");
    const closeOnDesktop = () => {
      if (desktop.matches) menu.current?.close();
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      desktop.removeEventListener("change", closeOnDesktop);
      document.body.style.overflow = previousOverflow;
    };
  }, [isMobileMenuOpen]);

  function openMenu() {
    menu.current?.showModal();
    setIsMobileMenuOpen(true);
    closeButton.current?.focus();
  }

  function keepFocusInMenu(event: React.KeyboardEvent<HTMLDialogElement>) {
    if (event.key !== "Tab") return;
    const controls = event.currentTarget.querySelectorAll<HTMLElement>("a[href], button");
    const first = controls[0];
    const last = controls[controls.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-200 bg-white font-sans",
        isScrolled ? "shadow-md border-b border-border-light py-2.5" : "border-b border-border-light/50 py-2.5 lg:py-4"
      )}
    >
      <Container className="flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="flex max-lg:min-h-11 items-center gap-2 group focus-visible:outline-2"
          aria-label="KITEX TRADING Home"
        >
          {wordmark}
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-7">
          {navigationLinks.filter((link) => !link.mobileOnly).map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "text-sm font-semibold tracking-wide transition-colors relative py-1 hover:text-primary focus-visible:outline-2",
                  isActive ? "text-primary" : "text-gray-600"
                )}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* CTA Button */}
        <div className="hidden lg:flex items-center gap-4">
          <Button href="/request-quote" size="md" variant="primary" className="bg-foreground hover:bg-primary-hover">
            Request Quote
            <ArrowRight className="size-4 ml-1" />
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          ref={trigger}
          type="button"
          className="lg:hidden grid size-11 place-items-center text-foreground focus-visible:outline-2 rounded-sm"
          onClick={openMenu}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-menu"
          aria-haspopup="dialog"
          aria-label="Open menu"
        >
          <Menu className="size-6" aria-hidden="true" />
        </button>
      </Container>

      {/* Mobile Drawer Menu */}
      <dialog
        ref={menu}
        id="mobile-menu"
        aria-label="Site navigation"
        className="fixed inset-0 m-0 h-dvh w-full max-h-none max-w-none overflow-hidden bg-white p-0 text-foreground"
        onKeyDown={keepFocusInMenu}
        onClose={() => {
          setIsMobileMenuOpen(false);
          trigger.current?.focus({ preventScroll: true });
        }}
      >
        <div className="flex h-full flex-col">
          <Container className="flex shrink-0 items-center justify-between border-b border-border-light py-2">
            <Link href="/" aria-label="KITEX TRADING Home" onNavigate={() => menu.current?.close()}>
              {wordmark}
            </Link>
            <button
              ref={closeButton}
              type="button"
              aria-label="Close menu"
              className="grid size-11 place-items-center rounded-sm"
              onClick={() => menu.current?.close()}
            >
              <X className="size-6" aria-hidden="true" />
            </button>
          </Container>
          <nav aria-label="Mobile navigation" className="flex flex-1 flex-col gap-1.5 overflow-y-auto overscroll-contain px-5 py-4">
            {navigationLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "min-h-11 shrink-0 text-lg font-bold py-2 border-b border-border-light/40 transition-colors focus-visible:outline-2",
                    isActive ? "text-primary border-primary/20" : "text-foreground"
                  )}
                  onNavigate={() => menu.current?.close()}
                >
                  {link.label}
                </Link>
              );
            })}
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 shrink-0 items-center py-2 text-lg font-bold text-whatsapp"
            >
              WhatsApp
            </a>
          </nav>

          <div className="shrink-0 px-5 pt-4 pb-[calc(1rem+env(safe-area-inset-bottom))] border-t border-border-light bg-secondary-bg flex flex-col gap-2">
            <Link
              href="/request-quote"
              className="flex h-12 w-full items-center justify-center rounded-md bg-primary px-6 text-base font-semibold text-white shadow-sm transition-colors hover:bg-primary-hover"
              onNavigate={() => menu.current?.close()}
            >
              Request Quote
            </Link>
            <div className="text-center text-xs text-gray-500">
              KITEX TRADING • Doha, Qatar
            </div>
          </div>
        </div>
      </dialog>
    </header>
  );
}
