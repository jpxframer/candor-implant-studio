import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";

const NAV_LINKS = [
  { label: "Results", href: "#results" },
  { label: "Pricing", href: "#pricing" },
  { label: "Surgeon", href: "#surgeon" },
  { label: "FAQ", href: "#faq" },
] as const;

export function SiteHeader() {
  return (
    <header className="w-full border-b border-line bg-page">
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 py-4 lg:px-[72px] lg:py-[18px]">
        <Link href="/" className="flex w-[125px] items-center gap-[3px]">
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
            <span className="text-[10px] leading-[10px] font-semibold text-forest-700">
              Implant Studio
            </span>
          </span>
        </Link>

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
          <Button className="px-4 py-3">Am I a candidate?</Button>
        </div>

        <div className="lg:hidden">
          <Button aria-label="Open menu" className="p-2">
            <Image src="/icons/menu.svg" alt="" width={24} height={24} />
          </Button>
        </div>
      </div>
    </header>
  );
}
