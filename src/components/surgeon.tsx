import Image from "next/image";

const QUOTE =
  '"I\'d rather turn someone away than sell them a treatment they don\'t need."';

const CREDENTIALS = [
  { label: "Board-certified prosthodontist", value: "ABP" },
  { label: "Years in full-arch care", value: "14" },
  { label: "Arches placed", value: "1,200+" },
  { label: "Your surgeon at every visit", value: "Always" },
] as const;

export function Surgeon() {
  return (
    <section
      id="surgeon"
      className="w-full scroll-mt-header bg-page lg:scroll-mt-header-lg"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 py-[25px] lg:px-[72px] lg:py-[75px]">
        {/* Mobile stacks copy → portrait → credentials, while desktop puts the
            portrait in its own column beside both. Grid placement reorders
            without duplicating any markup. */}
        <div className="grid gap-6 lg:grid-cols-[520px_1fr] lg:items-center lg:gap-x-8 lg:gap-y-[50px]">
          <div className="relative order-2 aspect-square w-full overflow-hidden rounded-lg lg:order-none lg:col-start-1 lg:row-span-2 lg:aspect-[520/587]">
            <Image
              src="/images/surgeon/dr-elena-marsh.png"
              alt="Dr. Elena Marsh, prosthodontist at Candor Implant Studio"
              fill
              sizes="(min-width: 1024px) 520px, 100vw"
              className="object-cover"
            />
          </div>

          <div className="order-1 flex flex-col gap-4 lg:order-none lg:col-start-2 lg:row-start-1 lg:gap-6">
            <div className="flex flex-col gap-4 lg:w-[384px] lg:gap-6">
              {/* Unlike the other sections, this eyebrow stays at the desktop
                  size and gap on mobile too. */}
              <h2 className="flex items-center gap-[2px] text-title-lg font-medium whitespace-nowrap text-accent lg:gap-2">
                <span>05.</span>
                <span>Your surgeon</span>
              </h2>
              <p className="text-heading text-ink-900 lg:text-heading-lg">
                Dr. Elena Marsh
              </p>
            </div>
            <blockquote className="text-statement text-forest-700 lg:text-statement-lg">
              {QUOTE}
            </blockquote>
          </div>

          <dl className="order-3 flex flex-col gap-4 lg:order-none lg:col-start-2 lg:row-start-2">
            {CREDENTIALS.map(({ label, value }) => (
              <div
                key={label}
                className="flex items-center justify-between gap-4 border-b border-solid border-bone-100 p-4 text-body lg:text-body-lg"
              >
                <dt className="text-ink-900">{label}</dt>
                <dd className="text-forest-700">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
