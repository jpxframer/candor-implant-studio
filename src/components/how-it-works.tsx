"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import { cn } from "@/lib/utils";

const STEPS = [
  {
    title: "Consultation and 3D scan",
    body: "One visit, about an hour. We scan your jaw, talk through your options, and give you a written price. No obligation.",
    image: "/images/how/step-1.png",
  },
  {
    title: "Your treatment plan",
    body: "Your surgeon maps each implant digitally, and our in-house lab designs teeth to fit your face.",
    image: "/images/how/step-2.png",
  },
  {
    title: "Surgery day",
    body: "Under sedation, we place your implants and fit a fixed set of temporary teeth. You go home with teeth the same day.",
    image: "/images/how/step-3.png",
  },
  {
    title: "Your final teeth",
    body: "After three to six months of healing, we fit your permanent zirconia teeth, built to last.",
    image: "/images/how/step-4.png",
  },
] as const;

const SWIPE_THRESHOLD = 40;

/* Figma's drop shadow on the active (green) control, `22805:404`. */
const ACTIVE_SHADOW =
  "shadow-[0px_1.674px_4.184px_0px_rgba(181,186,203,0.31),0px_17.573px_10.878px_0px_rgba(181,187,203,0.16),0px_31.798px_12.552px_0px_rgba(181,187,203,0.05),0px_50.207px_14.225px_0px_rgba(181,193,203,0.01)]";

/* Each direction keeps its own Figma glyph (left is "sharp", right is
   "round"); only the stroke colour changes with the state. */
const ARROWS = {
  previous: {
    label: "Previous step",
    active: "/icons/arrow-left-inverse.svg",
    inactive: "/icons/arrow-left.svg",
  },
  next: {
    label: "Next step",
    active: "/icons/arrow-right.svg",
    inactive: "/icons/arrow-right-muted.svg",
  },
} as const;

/* A control that can move is the green `22805:404` style; one at the end of
   the track takes the light `22805:402` style to show it can't go further. */
function ArrowButton({
  direction,
  disabled,
  onClick,
}: {
  direction: keyof typeof ARROWS;
  disabled: boolean;
  onClick: () => void;
}) {
  const arrow = ARROWS[direction];
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={arrow.label}
      aria-controls="how-it-works-steps"
      className={cn(
        "flex items-center rounded-lg border border-solid p-2 transition-colors",
        disabled
          ? "cursor-not-allowed border-line bg-page"
          : `cursor-pointer border-white/40 bg-forest-900 ${ACTIVE_SHADOW}`,
      )}
    >
      <Image
        src={disabled ? arrow.inactive : arrow.active}
        alt=""
        width={24}
        height={24}
      />
    </button>
  );
}

export function HowItWorks() {
  const [index, setIndex] = useState(0);
  const [stepDistance, setStepDistance] = useState(0);
  const slideRef = useRef<HTMLLIElement>(null);
  const dragStartX = useRef<number | null>(null);

  const step = STEPS[index];
  const isFirst = index === 0;
  const isLast = index === STEPS.length - 1;

  // Slides are full-width on mobile but a fixed 448px on desktop, so the
  // distance per step is measured rather than hardcoded.
  useEffect(() => {
    const slide = slideRef.current;
    if (!slide) return;
    const update = () => {
      const track = slide.parentElement;
      if (!track) return;
      const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0;
      setStepDistance(slide.getBoundingClientRect().width + gap);
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(slide);
    return () => observer.disconnect();
  }, []);

  // Functional update: several clicks in one tick must each advance a step
  // rather than all reading the same stale `index`.
  const go = (delta: number) =>
    setIndex((current) =>
      Math.min(STEPS.length - 1, Math.max(0, current + delta)),
    );

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    dragStartX.current = event.clientX;
  };

  const onPointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const delta = event.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(delta) < SWIPE_THRESHOLD) return;
    go(delta < 0 ? 1 : -1);
  };

  return (
    <section
      id="how-it-works"
      className="w-full scroll-mt-header bg-page lg:scroll-mt-header-lg"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 py-[25px] lg:px-[72px] lg:py-[75px]">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
          <div className="flex flex-col gap-4 lg:w-[526px] lg:shrink-0 lg:gap-6">
            <div className="flex flex-col gap-[50px] lg:gap-[100px]">
              <div className="flex flex-col gap-4 lg:w-[384px] lg:gap-6">
                <h2 className="flex items-center gap-[2px] text-title font-medium whitespace-nowrap text-forest-900 lg:gap-2 lg:text-title-lg">
                  <span>03.</span>
                  <span>How it works</span>
                </h2>
                <p className="text-heading text-ink-900 lg:text-heading-lg">
                  Four visits. No surprises.
                </p>
              </div>

              <div className="flex flex-col gap-4 lg:gap-6">
                <p className="text-numeral text-forest-900 lg:text-numeral-lg">
                  {String(index + 1).padStart(2, "0")}/
                  {String(STEPS.length).padStart(2, "0")}
                </p>
                <div className="flex flex-col gap-2">
                  <p className="text-statement text-forest-700 lg:text-statement-lg">
                    {step.title}
                  </p>
                  <p className="text-body text-secondary lg:text-body-lg">
                    {step.body}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <ArrowButton
                direction="previous"
                disabled={isFirst}
                onClick={() => go(-1)}
              />
              <ArrowButton
                direction="next"
                disabled={isLast}
                onClick={() => go(1)}
              />
            </div>
          </div>

          {/* Overflow-hidden mirrors the frame's clip: the next image peeks in
              from the right on desktop and is fully off-screen on mobile. */}
          <div
            className="touch-pan-y overflow-hidden lg:min-w-0 lg:flex-1"
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
          >
            <ul
              id="how-it-works-steps"
              aria-live="polite"
              className="flex gap-4 transition-transform duration-500 ease-out motion-reduce:transition-none lg:gap-6"
              style={{ transform: `translateX(-${index * stepDistance}px)` }}
            >
              {STEPS.map(({ title, image }, slideIndex) => (
                <li
                  key={title}
                  ref={slideIndex === 0 ? slideRef : undefined}
                  aria-hidden={slideIndex !== index}
                  className="relative aspect-square w-full shrink-0 overflow-hidden rounded-lg lg:aspect-[448/630] lg:w-[448px]"
                >
                  <Image
                    src={image}
                    alt={`Step ${slideIndex + 1}: ${title}`}
                    fill
                    sizes="(min-width: 1024px) 448px, 100vw"
                    className="object-cover"
                    draggable={false}
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
