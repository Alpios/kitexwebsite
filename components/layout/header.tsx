"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight } from "lucide-react";
import { Container } from "../ui/container";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";

const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Contact", href: "/contact" },
  { label: "Request Quote", href: "/request-quote" },
];

export function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  // Monitor scroll to add shadow/border
  React.useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    // Initial check
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Lock scroll when mobile menu is open
  React.useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-200 bg-white font-sans",
        isScrolled ? "shadow-md border-b border-border-light py-2.5" : "border-b border-border-light/50 py-4"
      )}
    >
      <Container className="flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 group focus-visible:outline-2"
          aria-label="KITEX TRADING Home"
        >
          <div className="flex items-center font-sans tracking-tight">
            <span className="text-2xl font-black text-primary tracking-tight">KITEX</span>
            <span className="text-2xl font-semibold text-foreground ml-1">TRADING</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-7">
          {navigationLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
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
          <Button href="/request-quote" size="sm" variant="primary">
            Request Quote
            <ArrowRight className="size-4 ml-1" />
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="lg:hidden p-2 text-foreground focus-visible:outline-2 rounded-sm"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-menu"
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
        >
          {isMobileMenuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </Container>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 top-[57px] bottom-0 z-40 bg-white border-t border-border-light lg:hidden flex flex-col justify-between"
          role="dialog"
          aria-modal="true"
        >
          <nav className="flex flex-col p-6 space-y-4 overflow-y-auto">
            {navigationLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "text-lg font-bold py-2 border-b border-border-light/40 transition-colors focus-visible:outline-2",
                    isActive ? "text-primary border-primary/20" : "text-foreground"
                  )}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="p-6 border-t border-border-light bg-secondary-bg flex flex-col gap-4">
            <Button
              href="/request-quote"
              size="lg"
              className="w-full text-center"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Request Quote
            </Button>
            <div className="text-center text-xs text-gray-500">
              KITEX TRADING • Doha, Qatar
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
