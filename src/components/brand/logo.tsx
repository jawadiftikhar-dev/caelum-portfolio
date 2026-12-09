import Link from "next/link";
import { Mark } from "@/components/brand/mark";

export function Logo({
  className,
  light = false,
}: {
  className?: string;
  light?: boolean;
}) {
  return (
    <Link
      href="/"
      aria-label="Elias Caelum — home"
      className={`group inline-flex items-center gap-2 ${light ? "text-[#f2f3ed]" : "text-ink"} ${className ?? ""}`}
    >
      <span className="font-display text-[1.32rem] font-semibold leading-none tracking-[-0.045em] transition-opacity group-hover:opacity-65">
        Elias Caelum
      </span>
      <Mark
        className={`h-2.5 w-2.5 shrink-0 transition-transform duration-500 group-hover:rotate-90 ${
          light ? "text-lime" : "text-accent"
        }`}
      />
    </Link>
  );
}
