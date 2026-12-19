import {
  BookOpen, Building2, Compass, Gem, Landmark, Layers, Receipt, ScrollText, ShieldCheck,
  Smartphone, Sparkles, Target, TrendingUp, Umbrella, type LucideProps,
} from "lucide-react";
import type { IconName } from "@/lib/content";

const map = {
  compass: Compass, shield: ShieldCheck, receipt: Receipt, smartphone: Smartphone, target: Target,
  book: BookOpen, trending: TrendingUp, umbrella: Umbrella, gem: Gem, building: Building2,
  landmark: Landmark, scroll: ScrollText, layers: Layers, sparkles: Sparkles,
} as const;

export function Icon({ name, ...props }: { name: IconName } & LucideProps) {
  const C = map[name];
  return <C aria-hidden strokeWidth={1.6} {...props} />;
}
