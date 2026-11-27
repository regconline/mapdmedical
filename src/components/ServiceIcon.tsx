import {
  Stethoscope, HeartPulse, Users, Baby, Brain, Scissors, Scale, Droplet, Syringe, Share2, FileText, ShieldPlus,
} from "lucide-react";
import type { ServiceIconName } from "@/lib/services";

const map = {
  stethoscope: Stethoscope, heartPulse: HeartPulse, users: Users, baby: Baby, brain: Brain, scissors: Scissors,
  scale: Scale, droplet: Droplet, syringe: Syringe, share: Share2, fileText: FileText, shield: ShieldPlus,
};

export function ServiceIcon({ icon, className = "h-6 w-6" }: { icon: ServiceIconName; className?: string }) {
  const Icon = map[icon];
  return <Icon className={className} strokeWidth={1.8} aria-hidden="true" />;
}
