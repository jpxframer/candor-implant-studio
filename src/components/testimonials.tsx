import Image from "next/image";

import { BeforeAfter } from "@/components/ui/before-after";
import { cn } from "@/lib/utils";

const COMPARISONS = [
  {
    name: "Robert Hadley",
    detail: "Failing teeth, lower arch",
    before: "/images/testimonials/robert-before.png",
    after: "/images/testimonials/robert-after.png",
  },
  {
    name: "Linda Morrison",
    detail: "Wore dentures for 11 years",
    before: "/images/testimonials/linda-before.png",
    after: "/images/testimonials/linda-after.png",
  },
  {
    name: "Denise Alvarez",
    detail: "Full upper and lower",
    before: "/images/testimonials/denise-before.png",
    after: "/images/testimonials/denise-after.png",
  },
] as const;

const QUOTE =
  '"They told me the price on the first visit and it never moved. I kept waiting for the catch. There wasn\'t one."';

function VideoCard({
  name,
  duration,
  poster,
}: {
  name: string;
  duration: string;
  poster: string;
}) {
  return (
    <div className="relative flex h-[350px] flex-col items-center justify-end gap-[100px] overflow-hidden rounded-[6px] px-4 pt-[100px] pb-4 lg:h-[475px] lg:gap-[135px] lg:px-6 lg:pt-[200px] lg:pb-6">
      <Image
        src={poster}
        alt=""
        fill
        sizes="(min-width: 1024px) 416px, 100vw"
        className="object-cover"
      />
      <div aria-hidden className="absolute inset-0 bg-black/40" />

      <button
        type="button"
        aria-label={`Play ${name}'s story`}
        className="relative flex w-11 cursor-pointer items-center justify-center rounded-lg border border-solid border-bone-50/40 bg-white/10 p-2 backdrop-blur-[1px]"
      >
        <Image src="/icons/play-circle.svg" alt="" width={24} height={24} />
      </button>

      <div className="relative w-full">
        <p className="font-serif text-signature text-bone-50 italic lg:text-signature-lg">
          {name}
        </p>
        <p className="mt-2 text-label-lg font-medium text-stone-300">
          {duration}
        </p>
      </div>
    </div>
  );
}

function QuoteCard() {
  return (
    <div className="flex h-[350px] items-center rounded-lg border border-solid border-line bg-bone-50 p-4 lg:h-[475px]">
      <div className="flex h-full flex-1 flex-col justify-between">
        <div>
          <Image
            src="/images/testimonials/linda-avatar.png"
            alt=""
            width={50}
            height={50}
            className="size-[50px] rounded-full object-cover"
          />
          <p className="mt-4 text-title font-medium text-ink-900 lg:text-title-lg">
            {QUOTE}
          </p>
        </div>
        <div>
          <p className="font-serif text-signature text-ink-900 italic lg:text-signature-lg">
            Linda Morrison
          </p>
          <p className="mt-2 text-label-lg font-medium text-secondary">
            patient since 2024
          </p>
        </div>
      </div>
    </div>
  );
}

export function Testimonials() {
  return (
    <section
      id="results"
      className="w-full scroll-mt-header bg-page lg:scroll-mt-header-lg"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 py-[25px] lg:px-[72px] lg:py-[75px]">
        <h2 className="flex items-center gap-[2px] text-title font-medium whitespace-nowrap text-accent lg:gap-2 lg:text-title-lg">
          <span>02.</span>
          <span>Real patients</span>
        </h2>

        <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-start lg:gap-[43px]">
          <p className="text-heading text-ink-900 lg:whitespace-nowrap lg:text-heading-lg">
            Their teeth. Their words.
          </p>
          <p className="text-body text-secondary lg:w-[592px] lg:text-body-lg">
            Every result here is a Candor patient, photographed in our studio.
            Drag the line to compare.
          </p>
        </div>

        {/* The mobile frame shows only the first comparison; the other two are
            desktop-only. */}
        <div className="mt-[34px] grid gap-6 lg:mt-[50px] lg:grid-cols-3">
          {COMPARISONS.map(({ name, detail, before, after }, index) => (
            <div key={name} className={cn(index > 0 && "hidden lg:block")}>
              <BeforeAfter
                beforeSrc={before}
                afterSrc={after}
                label={name}
                priority={index === 0}
              />
              <p className="mt-2 text-title font-medium text-ink-900 lg:mt-4 lg:text-title-lg">
                {name}
              </p>
              <p className="mt-2 text-label font-medium text-secondary lg:text-label-lg">
                {detail}
              </p>
            </div>
          ))}
        </div>

        {/* Grid, not flex: `flex-1` spreads free space on top of each card's
            padding, so the differing paddings would make the columns unequal
            (which is exactly why they are unequal in the Figma frame). Grid
            tracks keep all three at 416 and aligned with the comparisons. */}
        <div className="mt-6 grid gap-4 lg:mt-[50px] lg:grid-cols-3 lg:gap-6">
          <VideoCard
            name="Robert, 68"
            duration="2 min"
            poster="/images/testimonials/robert-video.png"
          />
          <QuoteCard />
          <VideoCard
            name="Denise, 57"
            duration="3 min"
            poster="/images/testimonials/denise-video.png"
          />
        </div>
      </div>
    </section>
  );
}
