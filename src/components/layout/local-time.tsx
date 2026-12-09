import { siteConfig } from "@/data/site";

export function LocalTime({ label = "Lisbon" }: { label?: string }) {
  return (
    <span>
      {label} · {siteConfig.location.timezoneLabel}
    </span>
  );
}
