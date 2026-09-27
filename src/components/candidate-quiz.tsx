"use client";

import { useId, useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Option = { title: string; caption: string };

const QUESTIONS: { prompt: string; options: Option[] }[] = [
  {
    prompt: "Which sounds like you?",
    options: [
      { title: "I wear dentures", caption: "Full or partial" },
      { title: "My teeth are failing", caption: "Loose, broken, or painful" },
      { title: "I'm missing several teeth", caption: "Upper, lower, or both" },
      { title: "I've been told I need implants", caption: "By another dentist" },
    ],
  },
  {
    prompt: "How long has this been going on?",
    options: [
      { title: "Under a year", caption: "It's fairly recent" },
      { title: "One to five years", caption: "I've been putting it off" },
      { title: "Over five years", caption: "It's been a long time" },
      { title: "I'm not sure", caption: "That's fine" },
    ],
  },
  {
    prompt: "What matters most to you?",
    options: [
      { title: "Eating properly again", caption: "Steak, apples, corn" },
      { title: "How my smile looks", caption: "In photos and in person" },
      { title: "Knowing the cost", caption: "And paying over time" },
      { title: "Getting it done fast", caption: "Fewer visits" },
    ],
  },
];

const RESULT_STEP = QUESTIONS.length;
/* Selection stays visible for a beat before the next question replaces it. */
const ADVANCE_DELAY_MS = 280;

function Field({
  id,
  label,
  type = "text",
  value,
  onChange,
  autoComplete,
}: {
  id: string;
  label: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
  autoComplete: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-label font-medium text-secondary lg:text-label-lg">
        {label}
      </label>
      <input
        id={id}
        type={type}
        required
        value={value}
        autoComplete={autoComplete}
        onChange={(event) => onChange(event.target.value)}
        className="rounded-lg border border-solid border-line bg-page px-4 py-3 text-body text-ink-900 outline-none focus-visible:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent lg:text-body-lg"
      />
    </div>
  );
}

export function CandidateQuiz() {
  const fieldPrefix = useId();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<(string | undefined)[]>([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const isResultStep = step === RESULT_STEP;
  const question = QUESTIONS[step];

  // The frame's fill widths don't map to a clean fraction (29.6% desktop,
  // 36.3% mobile for question 1), so this follows the "N of 3" label instead.
  const progress = (Math.min(step + 1, QUESTIONS.length) / QUESTIONS.length) * 100;

  const select = (value: string) => {
    setAnswers((current) => {
      const next = [...current];
      next[step] = value;
      return next;
    });
    window.setTimeout(() => setStep((current) => current + 1), ADVANCE_DELAY_MS);
  };

  const restart = () => {
    setStep(0);
    setAnswers([]);
    setName("");
    setPhone("");
    setIsSubmitted(false);
  };

  return (
    /* tabIndex={-1} is what makes the CTAs' #candidate jump land keyboard
       focus inside the quiz: Next focuses a hash target after scrolling to it,
       and .focus() on a plain <section> would do nothing. It stays out of the
       tab order and draws no ring, since programmatic focus on a non-interactive
       element doesn't match :focus-visible. */
    <section
      id="candidate"
      tabIndex={-1}
      className="w-full scroll-mt-header bg-page outline-none lg:scroll-mt-header-lg"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 py-[25px] lg:px-[72px] lg:py-[75px]">
        <div className="flex flex-col gap-6 lg:gap-[50px]">
          {/* Progress header */}
          <div className="flex flex-col gap-4 lg:gap-6">
            <div className="flex flex-col gap-4 text-title font-medium whitespace-nowrap lg:flex-row lg:items-center lg:justify-between lg:text-title-lg">
              <h2 className="flex items-center gap-[2px] text-accent lg:gap-2">
                <span>06.</span>
                <span>Are implants right for you?</span>
              </h2>
              <p className="text-forest-700" aria-live="polite">
                {isSubmitted
                  ? "All done"
                  : isResultStep
                    ? "Your result"
                    : `Question ${step + 1} of ${QUESTIONS.length}`}
              </p>
            </div>
            <div className="h-[2px] w-full bg-bone-100">
              <div
                className="h-[2px] rounded-[2px] bg-accent transition-[width] duration-300 ease-out motion-reduce:transition-none"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Questions */}
          {!isResultStep && question && (
            <div className="flex flex-col gap-6">
              {/* A <fieldset>/<legend> would be the obvious markup, but browsers
                  render a legend outside the fieldset's flex flow: it ignores
                  the gap and shrinks to fit. role="radiogroup" + aria-labelledby
                  gives the same grouped, named semantics and lays out normally. */}
              <div
                role="radiogroup"
                aria-labelledby={`${fieldPrefix}-prompt`}
                className="flex flex-col gap-6 lg:gap-[50px]"
              >
                <p
                  id={`${fieldPrefix}-prompt`}
                  className="text-heading text-ink-900 lg:text-heading-lg"
                >
                  {question.prompt}
                </p>
                <div className="grid gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-4">
                {question.options.map(({ title, caption }) => {
                  const isSelected = answers[step] === title;
                  return (
                    <label
                      key={title}
                      className={cn(
                        "flex min-h-[128px] cursor-pointer flex-col justify-between rounded-lg border border-solid p-4 transition-colors lg:min-h-[182px]",
                        "has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent",
                        isSelected
                          ? "border-accent bg-bone-100"
                          : "border-bone-100 hover:bg-bone-100",
                      )}
                    >
                      <input
                        type="radio"
                        name={`${fieldPrefix}-step-${step}`}
                        value={title}
                        checked={isSelected}
                        onChange={() => select(title)}
                        className="sr-only"
                      />
                      <span
                        className={cn(
                          "text-title font-medium lg:text-title-lg",
                          isSelected ? "text-forest-700" : "text-ink-900",
                        )}
                      >
                        {title}
                      </span>
                      <span className="text-label font-medium text-secondary lg:text-label-lg">
                        {caption}
                      </span>
                    </label>
                  );
                })}
                </div>
              </div>
              {step > 0 && (
                <button
                  type="button"
                  onClick={() => setStep((current) => current - 1)}
                  className="w-fit cursor-pointer text-label font-medium text-secondary underline-offset-4 transition-colors hover:text-accent hover:underline lg:text-label-lg"
                >
                  Back
                </button>
              )}
            </div>
          )}

          {/* Result + form, or the confirmation once sent */}
          {isResultStep && (
            <div className="flex flex-col gap-6 lg:gap-[50px]">
              {isSubmitted ? (
                <div className="flex flex-col gap-4 lg:gap-6">
                  <p className="text-heading text-ink-900 lg:text-heading-lg">
                    Thanks. We&rsquo;ll call you within one working day.
                  </p>
                  <button
                    type="button"
                    onClick={restart}
                    className="w-fit cursor-pointer text-label font-medium text-secondary underline-offset-4 transition-colors hover:text-accent hover:underline lg:text-label-lg"
                  >
                    Start over
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex flex-col gap-4 lg:max-w-[746px] lg:gap-6">
                    <p className="text-heading text-ink-900 lg:text-heading-lg">
                      You sound like a good fit for a consultation.
                    </p>
                    <p className="text-body text-secondary lg:text-body-lg">
                      Leave your details and our patient coordinator will call to
                      book your free scan. No obligation, and you&rsquo;ll get
                      your price in writing.
                    </p>
                  </div>

                  <form
                    onSubmit={(event) => {
                      event.preventDefault();
                      setIsSubmitted(true);
                    }}
                    className="flex flex-col gap-4 lg:gap-6"
                  >
                    <div className="grid gap-4 md:grid-cols-[1fr_1fr_auto] md:gap-6">
                      <Field
                        id={`${fieldPrefix}-name`}
                        label="Your name"
                        value={name}
                        onChange={setName}
                        autoComplete="name"
                      />
                      <Field
                        id={`${fieldPrefix}-phone`}
                        label="Phone number"
                        type="tel"
                        value={phone}
                        onChange={setPhone}
                        autoComplete="tel"
                      />
                      {/* The spacer mirrors a field's label + gap, so on desktop
                          the button's box lines up with the inputs rather than
                          with their labels; flex-1 then matches their height. */}
                      <div className="flex flex-col gap-2">
                        <span
                          aria-hidden
                          className="hidden md:block md:text-label lg:text-label-lg"
                        >
                          &nbsp;
                        </span>
                        <Button
                          type="submit"
                          className="w-full px-5 py-3 md:flex-1"
                        >
                          Book my free scan
                        </Button>
                      </div>
                    </div>
                    <p className="text-label font-medium text-secondary lg:text-label-lg">
                      We&rsquo;ll only use your number to arrange your
                      consultation.
                    </p>
                  </form>

                  <button
                    type="button"
                    onClick={() => setStep((current) => current - 1)}
                    className="w-fit cursor-pointer text-label font-medium text-secondary underline-offset-4 transition-colors hover:text-accent hover:underline lg:text-label-lg"
                  >
                    Back
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
