"use client";

import Image from "next/image";
import { useId, useState } from "react";

import { cn } from "@/lib/utils";

const FAQS = [
  {
    question: "What will it really cost me?",
    answer:
      "Most patients pay $19,900 per arch, everything included. Your exact price is confirmed in writing at your consultation, before you commit to anything.",
  },
  {
    question: "Does it hurt?",
    answer:
      "You're sedated during surgery. Expect soreness and swelling for a few days after, which most people manage with ordinary pain relief.",
  },
  {
    question: "Will my teeth look fake?",
    answer:
      "Your teeth are designed in our own lab to suit your face, skin tone, and age. Natural, not bright white.",
  },
  {
    question: "How long do implants last?",
    answer:
      "With good care, the implants themselves can last decades. Final teeth typically last 15 years or more before they need attention.",
  },
  {
    question: "Can I eat normally?",
    answer:
      "Soft foods for the first few weeks while you heal. After your final teeth are fitted, most patients eat whatever they like.",
  },
  {
    question: "What if I'm not a candidate?",
    answer:
      "We'll tell you at your consultation and explain what would work better for you, even if it's not something we offer.",
  },
] as const;

export function Faq() {
  const prefix = useId();
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="faq"
      className="w-full scroll-mt-header bg-page lg:scroll-mt-header-lg"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 py-[25px] lg:px-[72px] lg:py-[75px]">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-8">
          <div className="flex flex-col gap-4 lg:w-[384px] lg:shrink-0 lg:gap-6">
            <h2 className="flex items-center gap-[2px] text-title font-medium whitespace-nowrap text-accent lg:gap-2 lg:text-title-lg">
              <span>07.</span>
              <span>Questions</span>
            </h2>
            <p className="text-heading text-ink-900 lg:text-heading-lg">
              What people ask us first.
            </p>
          </div>

          <dl className="flex flex-col gap-4 lg:min-w-0 lg:flex-1">
            {FAQS.map(({ question, answer }, index) => {
              const isOpen = index === openIndex;
              const panelId = `${prefix}-answer-${index}`;
              return (
                <div
                  key={question}
                  className="rounded-lg border border-solid border-line p-4"
                >
                  <dt>
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? -1 : index)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                    >
                      <span className="text-title font-medium text-ink-900 lg:text-title-lg">
                        {question}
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
                  </dt>
                  {isOpen && (
                    <dd
                      id={panelId}
                      className="mt-4 text-body-sm text-secondary lg:text-body-sm-lg"
                    >
                      {answer}
                    </dd>
                  )}
                </div>
              );
            })}
          </dl>
        </div>
      </div>
    </section>
  );
}
