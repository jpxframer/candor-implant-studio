"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";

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

/* Figma's drop shadow on the "next" control. */
const NEXT_SHADOW =
  "shadow-[0px_1.674px_4.184px_0px_rgba(181,186,203,0.31),0px_17.573px_10.878px_0px_rgba(181,187,203,0.16),0px_31.798px_12.552px_0px_rgba(181,187,203,0.05),0px_50.207px_14.225px_0px_rgba(181,193,203,0.01)]";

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
              <button
                type="button"
                onClick={() => go(-1)}
                disabled={isFirst}
                aria-label="Previous step"
                aria-controls="how-it-works-steps"
                className="flex cursor-pointer items-center rounded-lg border border-solid border-line bg-page p-2 transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Image
                  src="/icons/arrow-left.svg"
                  alt=""
                  width={24}
                  height={24}
                />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                disabled={isLast}
                aria-label="Next step"
                aria-controls="how-it-works-steps"
                className={`flex cursor-pointer items-center rounded-lg border border-solid border-white/40 bg-forest-900 p-2 transition-opacity disabled:cursor-not-allowed disabled:opacity-40 ${NEXT_SHADOW}`}
              >
                <Image
                  src="/icons/arrow-right.svg"
                  alt=""
                  width={24}
                  height={24}
                />
              </button>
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
