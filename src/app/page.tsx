import { CandidateQuiz } from "@/components/candidate-quiz";
import { Hero } from "@/components/hero";
import { HowItWorks } from "@/components/how-it-works";
import { Pricing } from "@/components/pricing";
import { SiteHeader } from "@/components/site-header";
import { StraightAnswers } from "@/components/straight-answers";
import { Surgeon } from "@/components/surgeon";
import { Testimonials } from "@/components/testimonials";

export default function Home() {
  return (
    <>
      <SiteHeader />
      {/* Offsets the fixed header so content starts below it and scrolls under. */}
      <main className="flex-1 pt-header lg:pt-header-lg">
        <Hero />
        <StraightAnswers />
        <Testimonials />
        <HowItWorks />
        <Pricing />
        <Surgeon />
        <CandidateQuiz />
      </main>
    </>
  );
}
