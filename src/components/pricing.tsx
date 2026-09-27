"use client";

import Image from "next/image";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/* Items 2-4 reuse the "How it works" photography on purpose: they are the same
   stages of the same journey, and the stock alternatives read cold and clinical
   next to this brand's warm, patient-facing imagery. Only aftercare needed a new
   photo — Pexels 5335300 by Moe Magners (Pexels licence, no attribution
   required). */
const INCLUDED = [
  {
    title: "Consultation and 3D CT scan.",
    body: "A 60 minute visit with your surgeon, a full 3D scan of your jaw, and a written treatment plan with your final price. Yours to keep, whatever you decide.",
    image: "/images/pricing/included-1.png",
  },
  {
    title: "Surgery and sedation.",
    body: "Implant placement under IV sedation, so you're relaxed and comfortable throughout. Most patients remember very little of the day.",
    image: "/images/how/step-3.png",
  },
  {
    title: "Same-day temporary teeth.",
    body: "A fixed set of teeth made in our lab and fitted before you go home. No gap, no removable plate.",
    image: "/images/how/step-2.png",
  },
  {
    title: "Final zirconia teeth.",
    body: "Once you've healed, usually three to six months, we fit your permanent teeth, shaped and shaded to suit your face.",
    image: "/images/how/step-4.png",
  },
  {
    title: "Two years of aftercare.",
    body: "Check-ups, cleanings, and adjustments for two full years. If something isn't right, we fix it.",
    image: "/images/pricing/aftercare.jpg",
  },
] as const;

export function Pricing() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="pricing"
      className="w-full scroll-mt-header bg-page lg:scroll-mt-header-lg"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 pt-[25px] pb-5 lg:px-[72px] lg:py-[75px]">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
          <div className="flex flex-col gap-[50px] lg:w-[526px] lg:shrink-0 lg:gap-[100px]">
            <div className="flex flex-col gap-4 lg:w-[384px] lg:gap-6">
              <h2 className="flex items-center gap-[2px] text-title font-medium whitespace-nowrap text-forest-900 lg:gap-2 lg:text-title-lg">
                <span>04.</span>
                <span>Pricing</span>
              </h2>
              <p className="text-heading text-ink-900 lg:text-heading-lg">
                One price. Everything in it.
              </p>
            </div>

            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-4">
                <p className="text-numeral text-accent lg:text-numeral-lg">
                  $19,900
                </p>
                <p className="text-[18px] leading-[28px] text-forest-700 lg:text-lead">
                  per arch, or from $329 a month with approved financing
                </p>
              </div>
              <Button href="#candidate" className="w-full px-5 py-3 md:w-fit">
                Am I a candidate?
              </Button>
              <p className="text-body-sm text-secondary lg:text-body-sm-lg">
                If anything in your plan changes, the new price is agreed in
                writing before we do the work.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-4 lg:w-[746px] lg:shrink-0">
            {INCLUDED.map(({ title, body, image }, index) => {
              const isOpen = index === openIndex;
              const panelId = `included-panel-${index}`;
              return (
                <div
                  key={title}
                  className={cn(
                    "rounded-lg border border-solid border-line p-4",
                    // Desktop drops the card outline for a single divider rule.
                    "lg:rounded-none lg:border-0 lg:border-b lg:border-bone-100",
                  )}
                >
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? -1 : index)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                    >
                      <span className="text-title font-medium text-ink-900 lg:text-title-lg">
                        {title}
                      </span>
                      <span className="flex shrink-0 items-center rounded-lg bg-page p-2">
                        <Image
                          src="/icons/chevron-down.svg"
                          alt=""
                          width={24}
                          height={24}
                          className={cn(
                            "transition-transform duration-200 motion-reduce:transition-none",
                            isOpen && "rotate-180",
                          )}
                        />
                      </span>
                    </button>
                  </h3>

                  {isOpen && (
                    <div id={panelId} role="region">
                      <p className="mt-2 text-body-sm text-secondary lg:mt-4 lg:text-body-sm-lg">
                        {body}
                      </p>
                      <div className="relative mt-4 aspect-[316/229] w-full overflow-hidden rounded-lg lg:aspect-[714/297]">
                        <Image
                          src={image}
                          alt={title.replace(/\.$/, "")}
                          fill
                          sizes="(min-width: 1024px) 714px, 100vw"
                          className="object-cover"
                        />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
