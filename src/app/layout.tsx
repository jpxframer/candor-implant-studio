import type { Metadata } from "next";
import { Instrument_Serif, Inter, Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  display: "swap",
});

// Only the Before/After chips use Inter, so just the one weight is loaded.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Candor Implant Studio — Smile again. For good.",
  description:
    "Full-arch dental implants in Scottsdale. One surgeon, one written price, and no pressure to commit.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    /* data-scroll-behavior is required by the smooth scrolling set in
       globals.css: it is how Next knows it may temporarily disable it during a
       route transition. Without it Next warns in dev. */
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${manrope.variable} ${instrumentSerif.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
