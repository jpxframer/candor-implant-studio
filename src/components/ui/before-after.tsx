"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { KeyboardEvent, PointerEvent as ReactPointerEvent } from "react";

const STEP = 2;
const SIZES = "(min-width: 1024px) 416px, 100vw";

/* The mobile frame draws the 416px image inside a 350px box, so it reads as a
   tighter crop than desktop. 416 / 350 = 1.1886. */
const MOBILE_ZOOM = "scale-[1.1886] lg:scale-100";

type BeforeAfterProps = {
  beforeSrc: string;
  afterSrc: string;
  /** Patient name, used to label the slider for assistive tech. */
  label: string;
  priority?: boolean;
};

export function BeforeAfter({
  beforeSrc,
  afterSrc,
  label,
  priority = false,
}: BeforeAfterProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const setFromClientX = useCallback((clientX: number) => {
    const element = containerRef.current;
    if (!element) return;
    const { left, width } = element.getBoundingClientRect();
    if (width === 0) return;
    const next = ((clientX - left) / width) * 100;
    setPosition(Math.min(100, Math.max(0, next)));
  }, []);

  // Tracking on window (not the element) keeps the drag alive when the pointer
  // leaves the image, which is how every native slider behaves.
  useEffect(() => {
    if (!isDragging) return;
    const onMove = (event: globalThis.PointerEvent) =>
      setFromClientX(event.clientX);
    const onUp = () => setIsDragging(false);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, [isDragging, setFromClientX]);

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    setFromClientX(event.clientX);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const next: Record<string, (current: number) => number> = {
      ArrowLeft: (current) => current - STEP,
      ArrowRight: (current) => current + STEP,
      Home: () => 0,
      End: () => 100,
    };
    const move = next[event.key];
    if (!move) return;
    event.preventDefault();
    setPosition((current) => Math.min(100, Math.max(0, move(current))));
  };

  return (
    <div
      ref={containerRef}
      onPointerDown={onPointerDown}
      className="relative aspect-square w-full touch-none overflow-hidden rounded-lg select-none"
    >
      <div className="absolute inset-0">
        <Image
          src={beforeSrc}
          alt={`${label} before treatment`}
          fill
          sizes={SIZES}
          priority={priority}
          className={`object-cover ${MOBILE_ZOOM}`}
        />
      </div>

      {/* Clipping the wrapper rather than the image keeps the reveal edge in the
          container's coordinate space, so it stays glued to the divider even
          while the image inside is scaled. */}
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 0 0 ${position}%)` }}
      >
        <Image
          src={afterSrc}
          alt={`${label} after treatment`}
          fill
          sizes={SIZES}
          priority={priority}
          className={`object-cover ${MOBILE_ZOOM}`}
        />
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 w-[3px] bg-white"
        style={{ left: `calc(${position}% - 1.5px)` }}
      />

      <button
        type="button"
        role="slider"
        aria-label={`${label}: drag to compare before and after`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        aria-valuetext={`${Math.round(position)}% before`}
        onKeyDown={onKeyDown}
        className="absolute top-1/2 size-8 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        style={{ left: `${position}%` }}
      >
        <Image
          src="/icons/drag-handle.svg"
          alt=""
          width={32}
          height={32}
          draggable={false}
        />
      </button>

      <span className="pointer-events-none absolute top-3 left-3 rounded-[4px] bg-black/55 px-[10px] py-[5px] font-tag text-tag font-semibold text-white">
        Before
      </span>
      <span className="pointer-events-none absolute top-3 right-3 rounded-[4px] bg-black/55 px-[10px] py-[5px] font-tag text-tag font-semibold text-white">
        After
      </span>
    </div>
  );
}
