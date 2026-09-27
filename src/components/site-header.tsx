"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";

const NAV_LINKS = [
  { label: "Results", href: "#results" },
  { label: "Pricing", href: "#pricing" },
  { label: "Surgeon", href: "#surgeon" },
  { label: "FAQ", href: "#faq" },
] as const;

export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // The overlay covers the page, so stop the page behind it from scrolling.
  useEffect(() => {
    if (!isMenuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isMenuOpen]);

  useEffect(() => {
    if (!isMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isMenuOpen]);

  // Resizing up to the desktop layout would otherwise leave the overlay stuck open.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setIsMenuOpen(false);
    };
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-page animate-drop">
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 py-4 lg:px-[72px] lg:py-[18px]">
        {/* Back to the hero. A plain <a>, not next/link: a Link to "/" is a
            no-op on the page you're already on, and a Link to a #fragment
            skips the browser's focus handling (gotcha #13). */}
        <a
          href="#hero"
          aria-label="Candor Implant Studio — back to top"
          className="flex w-[125px] items-center gap-[3px]"
          onClick={() => setIsMenuOpen(false)}
        >
          <Image
            src="/icons/logo-mark.svg"
            alt=""
            width={30}
            height={30}
            priority
          />
          <span className="flex min-w-0 flex-1 flex-col gap-[2px]">
            <span className="text-[20px] leading-[20px] font-medium text-accent">
              CANDOR
            </span>
            {/* The leading space is intentional (and in the Figma source): it
                optically aligns "Implant" with the "C" of CANDOR above. It has
                to be a non-breaking space — a plain leading space is collapsed
                away by the browser. */}
            <span className="text-[10px] leading-[10px] font-semibold text-forest-700">
              &nbsp;Implant Studio
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              className="flex items-center justify-center px-4 py-2 text-caption text-secondary transition-colors hover:text-accent"
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* Display is toggled on the wrapper: `hidden` on the Button itself
            would lose to the `inline-flex` in its own base classes. */}
        <div className="hidden lg:block">
          <Button href="#candidate" className="px-4 py-3">
            Am I a candidate?
          </Button>
        </div>

        <div className="lg:hidden">
          <Button
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav"
            onClick={() => setIsMenuOpen((open) => !open)}
            className="p-2"
          >
            <Image
              src={isMenuOpen ? "/icons/close.svg" : "/icons/menu.svg"}
              alt=""
              width={24}
              height={24}
            />
          </Button>
        </div>
      </div>

      {isMenuOpen && (
        <div
          id="mobile-nav"
          className="fixed inset-x-0 top-header bottom-0 flex flex-col bg-page px-5 py-6 lg:hidden"
        >
          <nav className="flex flex-col">
            {NAV_LINKS.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                onClick={() => setIsMenuOpen(false)}
                className="py-4 text-body text-secondary transition-colors hover:text-accent"
              >
                {label}
              </Link>
            ))}
          </nav>
          <Button
            href="#candidate"
            className="mt-6 w-full px-5 py-3"
            onClick={() => setIsMenuOpen(false)}
          >
            Am I a candidate?
          </Button>
        </div>
      )}
    </header>
  );
}
