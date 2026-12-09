import { Marquee, MarqueeItem } from "@/components/ui/marquee";

const partners = [
  "Meridian Capital",
  "Terra Collective",
  "Motive",
  "Forma Arquitetos",
  "Aster Health",
  "Nocturne Records",
  "Vela",
  "Praxis Studio",
];

export function ClientMarquee() {
  return (
    <section
      className="border-y border-line bg-surface/40"
      aria-label="Selected partners"
    >
      <div className="flex flex-col md:flex-row md:items-center">
        <div className="shell flex shrink-0 items-center gap-3 py-4 md:py-5">
          <span className="availability-dot" aria-hidden="true" />
          <span className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-muted">
            Selected partners
          </span>
        </div>
        <div className="min-w-0 flex-1 border-t border-line md:border-l md:border-t-0">
          <Marquee duration={46} className="py-2.5">
            {partners.map((partner) => (
              <MarqueeItem key={partner}>
                <span className="font-serif text-[1.35rem] tracking-[-0.02em] text-ink-soft md:text-[1.55rem]">
                  {partner}
                </span>
              </MarqueeItem>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
}
