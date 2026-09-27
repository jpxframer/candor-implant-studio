import Image from "next/image";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const AVATARS = [
  "/images/avatar-1.png",
  "/images/avatar-2.png",
  "/images/avatar-3.png",
] as const;

const PILLS = ["Teeth in one day", "Sedation available", "0% financing"] as const;

/* The pills rise one after another once the image card has landed. Spelled
   out in full so Tailwind can see each class. */
const PILL_DELAYS = [
  "[--rise-delay:800ms]",
  "[--rise-delay:880ms]",
  "[--rise-delay:960ms]",
] as const;

function Pill({ children, className }: { children: string; className?: string }) {
  return (
    <div
      className={cn(
        "flex items-center justify-center rounded-lg border border-solid border-bone-50/40",
        "bg-white/10 p-2 backdrop-blur-[1px]",
        "text-title font-medium whitespace-nowrap text-bone-50 lg:text-title-lg",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function Hero() {
  return (
    /* The header logo links here. tabIndex={-1} lets the jump land keyboard
       focus in the hero (a plain <section> can't take focus); like the quiz,
       it stays out of the tab order and draws no ring. The scroll margin
       clears the fixed header, so the jump lands back at the very top. */
    <section
      id="hero"
      tabIndex={-1}
      className="w-full scroll-mt-header bg-page outline-none lg:scroll-mt-header-lg"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 pt-12 pb-14 lg:px-[72px] lg:pt-[72px] lg:pb-12">
        <div className="flex flex-col items-center">
          {/* Headline + subhead */}
          <div className="flex w-full max-w-[1010px] flex-col items-center text-center">
            <h1 className="flex w-full flex-col items-center gap-4 font-normal">
              <span className="w-full text-display text-ink-900 animate-rise lg:text-display-lg">
                Smile again.
              </span>
              <span className="w-full font-serif text-display-italic text-forest-800 italic [--rise-delay:100ms] animate-rise lg:text-display-italic-lg">
                For good.
              </span>
            </h1>
            <p className="mt-4 w-full text-body-lg text-secondary [--rise-delay:200ms] animate-rise lg:mt-6">
              Full-arch dental implants in Scottsdale. One surgeon, one written
              price, and no pressure to commit.
            </p>
          </div>

          {/* Calls to action */}
          <div className="mt-6 flex w-full flex-col gap-2 [--rise-delay:300ms] animate-rise md:w-auto md:flex-row md:gap-4">
            <Button
              variant="primary"
              href="#candidate"
              className="w-full px-5 py-3 md:w-auto"
            >
              Am I a candidate?
            </Button>
            <Button
              variant="secondary"
              href="#results"
              className="w-full px-5 py-3 md:w-auto"
            >
              See Results
            </Button>
          </div>

          {/* Social proof */}
          <div className="mt-6 flex flex-col items-center gap-2 [--rise-delay:400ms] animate-rise lg:mt-[50px] lg:flex-row">
            <div className="flex items-center">
              {AVATARS.map((src, index) => (
                <Image
                  key={src}
                  src={src}
                  alt=""
                  width={50}
                  height={50}
                  className={cn(
                    "size-[50px] rounded-full object-cover",
                    index < AVATARS.length - 1 && "-mr-5",
                  )}
                />
              ))}
            </div>
            <div className="flex items-center gap-1 lg:gap-2">
              <Image
                src="/icons/rating-star.svg"
                alt=""
                width={24}
                height={24}
              />
              <p className="flex items-center gap-1 whitespace-nowrap lg:gap-2">
                <span className="text-lead text-accent">4.9</span>
                <span className="text-body-lg text-secondary">
                  640 Google Reviews
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Hero image card — travels further than the copy, since it is the
            heaviest element, and its pills rise out of it once it lands. */}
        <div className="relative mt-6 aspect-[350/309] w-full overflow-hidden rounded-lg border border-solid border-white/40 [--rise-delay:500ms] [--rise-distance:48px] animate-rise lg:mt-[50px] lg:aspect-[1296/620]">
          <Image
            src="/images/hero.png"
            alt="Patient smiling at home after full-arch implant treatment"
            width={1024}
            height={1024}
            priority
            sizes="(min-width: 1024px) 1296px, 100vw"
            className={cn(
              "absolute max-w-none object-cover",
              "top-[-54.88%] left-[-55.61%] h-[230.95%] w-[201.26%]",
              "lg:top-[-42.64%] lg:left-0 lg:h-[209.03%] lg:w-full",
            )}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent from-[65.7%] to-black/50 to-[99%] lg:from-[74.598%] lg:to-black/24 lg:to-[93.818%]"
          />
          <div className="absolute inset-x-0 bottom-0 grid grid-cols-2 gap-2 px-2 pb-4 md:inset-x-auto md:left-0 md:flex md:gap-[19px] md:px-12 md:pb-12">
            {PILLS.map((label, index) => (
              <Pill
                key={label}
                className={cn(
                  "[--rise-distance:16px] animate-rise",
                  PILL_DELAYS[index],
                  index === PILLS.length - 1 && "justify-self-start",
                )}
              >
                {label}
              </Pill>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
