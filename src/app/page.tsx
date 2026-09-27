import { Hero } from "@/components/hero";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  return (
    <>
      <SiteHeader />
      {/* Offsets the fixed header so content starts below it and scrolls under. */}
      <main className="flex-1 pt-header lg:pt-header-lg">
        <Hero />
      </main>
    </>
  );
}
