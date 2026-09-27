const STATEMENT_LEAD =
  "Most clinics won't tell you the price until you're in the chair. ";
const STATEMENT_REST =
  "We'd rather you know before you walk in, including whether implants are right for you at all.";

const STATS = [
  {
    value: "$19,900",
    description:
      "Starting price per arch. Scan, surgery, both sets of teeth, and aftercare included.",
  },
  {
    value: "1 day",
    description:
      "From surgery to a fixed set of teeth you can smile and eat with.",
  },
  {
    value: "1 in 5",
    description:
      "People we see are better served by something else. When that's you, we'll say so.",
  },
] as const;

export function StraightAnswers() {
  return (
    <section
      id="straight-answers"
      className="w-full scroll-mt-header bg-page lg:scroll-mt-header-lg"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 py-[25px] lg:px-[72px] lg:py-[75px]">
        {/* items-start only at lg: in the mobile column it would collapse the
            statement to its content width instead of filling the container. */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-[228px]">
          <h2 className="flex shrink-0 items-center gap-[2px] text-title font-medium whitespace-nowrap text-forest-900 lg:gap-2 lg:text-title-lg">
            <span>01.</span>
            <span>Straight answers</span>
          </h2>
          <p className="text-statement text-ink-900 lg:flex-1 lg:text-statement-lg">
            {STATEMENT_LEAD}
            <span className="text-secondary">{STATEMENT_REST}</span>
          </p>
        </div>

        <dl className="mt-[26px] flex flex-col gap-4 md:flex-row md:gap-6 lg:mt-[75px]">
          {STATS.map(({ value, description }) => (
            <div
              key={value}
              className="flex flex-col gap-2 rounded-lg border border-solid border-line bg-bone-50 p-4 md:flex-1"
            >
              <dt className="text-statement text-forest-900 lg:text-statement-lg">
                {value}
              </dt>
              <dd className="text-body-sm text-secondary lg:text-body-sm-lg">
                {description}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
