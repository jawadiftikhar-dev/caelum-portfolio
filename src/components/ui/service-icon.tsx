import { Compass, Code2, PenTool, Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const icons: Record<string, LucideIcon> = {
  Compass,
  Code2,
  PenTool,
  Sparkles,
};

export function ServiceIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Icon = icons[name] ?? Compass;
  return <Icon className={className} strokeWidth={1.3} />;
}
