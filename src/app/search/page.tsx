import type { Metadata } from "next";
import { SearchPageClient } from "@/components/search/search-page";

export const metadata: Metadata = {
  title: "Search",
  description:
    "Search the complete Caelum Studio archive — projects, services, journal notes and practical answers.",
  alternates: { canonical: "/search" },
  robots: { index: false, follow: true },
};

export default function SearchPage() {
  return (
    <>
      <div className="min-h-[100svh] bg-[#080b10] text-[#f2f3ed]">
        <div className="shell-wide py-20">
          <p className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-lime">
            Search / Global index
          </p>
          <h1 className="mt-5 font-display text-[clamp(2.4rem,6vw,5rem)] font-medium leading-[0.95] tracking-[-0.05em]">
            Search the studio.
          </h1>
          <p className="mt-4 max-w-[30rem] text-sm leading-relaxed text-white/55">
            Loading the complete archive — projects, services, notes and
            practical answers.
          </p>
        </div>
      </div>
      <SearchPageClient />
    </>
  );
}
