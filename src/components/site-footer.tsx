import Image from "next/image";

/* A line with an `href` renders as a link; the rest stay plain text. The
   shape is annotated rather than inferred with `as const`, so destructuring
   `href` off the lines that don't carry one still typechecks. */
type FooterLine = { text: string; href?: string };

const COLUMNS: { label: string; lines: FooterLine[] }[] = [
  {
    label: "Visit",
    lines: [{ text: "7150 E Camelback Rd, Scottsdale, AZ 85251" }],
  },
  {
    label: "Hours",
    lines: [{ text: "Monday to Thursday, 8am to 5pm. Friday, 8am to 2pm." }],
  },
  {
    label: "Talk to Us",
    lines: [
      { text: "(480) 555 0142", href: "tel:+14805550142" },
      { text: "Am I a candidate?", href: "#candidate" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="w-full bg-page">
      <div className="mx-auto w-full max-w-[1440px] px-5 py-[25px] lg:px-[72px] lg:py-[75px]">
        <div className="flex flex-col gap-6 lg:gap-[50px]">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-4">
            <div className="flex flex-col gap-4 lg:flex-1">
              <div className="flex w-[125px] items-center gap-[3px]">
                <Image
                  src="/icons/logo-mark.svg"
                  alt=""
                  width={30}
                  height={30}
                />
                <span className="flex min-w-0 flex-1 flex-col gap-[2px]">
                  <span className="text-[20px] leading-[20px] font-medium text-accent">
                    CANDOR
                  </span>
                  {/* Same optical space as the header wordmark. */}
                  <span className="text-[10px] leading-[10px] font-semibold text-forest-700">
                    &nbsp;Implant Studio
                  </span>
                </span>
              </div>
              <p className="text-body-sm-lg text-forest-700">
                Full-arch implants, without the fine print.
              </p>
            </div>

            <div className="flex flex-col gap-4 md:flex-row md:gap-8 lg:w-[818px] lg:shrink-0 lg:gap-[100px]">
              {COLUMNS.map(({ label, lines }) => (
                <div key={label} className="flex flex-col gap-1 md:flex-1">
                  <p className="text-lead text-ink-900">{label}</p>
                  {lines.map(({ text, href }) =>
                    href ? (
                      /* Plain anchors: a fragment and a `tel:` are not app
                         routes, and the router would swallow the fragment's
                         focus behaviour. See ui/button.tsx. */
                      <a
                        key={text}
                        href={href}
                        className="w-fit text-body-sm-lg text-secondary underline-offset-4 transition-colors hover:text-accent hover:underline"
                      >
                        {text}
                      </a>
                    ) : (
                      <p key={text} className="text-body-sm-lg text-secondary">
                        {text}
                      </p>
                    ),
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* The oversized lockup keeps the same proportions at both sizes —
              the mark is 23.87% of the row and "CANDOR" 15.91% — so container
              query units reproduce the desktop and mobile frames exactly from
              one set of values, instead of two hardcoded scales. */}
          <div className="@container flex w-full items-center gap-[2.387cqw]">
            <Image
              src="/icons/logo-mark.svg"
              alt=""
              width={310}
              height={311}
              className="h-auto w-[23.8704cqw] shrink-0"
            />
            <div className="flex min-w-0 flex-1 flex-col gap-[1.59136cqw]">
              <p className="text-[15.9136cqw] leading-[15.9136cqw] font-medium text-accent">
                CANDOR
              </p>
              <p className="text-[7.9568cqw] leading-[7.9568cqw] font-semibold text-forest-700">
                &nbsp;Implant Studio
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
