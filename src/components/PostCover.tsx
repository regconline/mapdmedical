import { Brain, HeartPulse, Home, Leaf, ShieldPlus, Stethoscope, Flower2 } from "lucide-react";
import type { Post } from "@/content/posts";

const map = {
  "General Health": { Icon: Stethoscope, bg: "from-brand-blue to-brand-navy" },
  "Men's Health": { Icon: HeartPulse, bg: "from-brand-navy to-brand-blue" },
  "Women's Health": { Icon: Flower2, bg: "from-[#2B78D8] to-brand-navy" },
  "Mental Health": { Icon: Brain, bg: "from-[#1B5FC0] to-[#0E8FBF]" },
  "Preventive Healthcare": { Icon: ShieldPlus, bg: "from-brand-blue-dark to-brand-navy" },
  "Family Health": { Icon: Home, bg: "from-brand-navy to-[#1B7FC4]" },
  "Healthy Living": { Icon: Leaf, bg: "from-[#0E8FBF] to-brand-blue-dark" },
} as const;

export function PostCover({ category, className = "aspect-[16/9]", large = false }: { category: Post["category"]; className?: string; large?: boolean }) {
  const { Icon, bg } = map[category];
  const pid = `p-${category.replace(/\W/g, "")}`;
  return (
    <div className={`relative overflow-hidden bg-gradient-to-br ${bg} ${className}`} aria-hidden="true">
      <svg className="absolute inset-0 h-full w-full opacity-[0.08]">
        <defs><pattern id={pid} width="40" height="40" patternUnits="userSpaceOnUse"><path d="M17 11h6v6h6v6h-6v6h-6v-6h-6v-6h6z" fill="#fff" /></pattern></defs>
        <rect width="100%" height="100%" fill={`url(#${pid})`} />
      </svg>
      <svg className="absolute bottom-[18%] left-0 w-full" viewBox="0 0 400 40" preserveAspectRatio="none">
        <path d="M0 22 H150 L162 22 L170 6 L180 36 L188 14 L195 22 H400" fill="none" stroke="#3CC4F0" strokeWidth="2" opacity=".7" />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className={`flex items-center justify-center rounded-3xl bg-white/10 text-white ring-1 ring-white/25 backdrop-blur-sm ${large ? "h-28 w-28" : "h-20 w-20"}`}>
          <Icon className={large ? "h-14 w-14" : "h-10 w-10"} strokeWidth={1.5} />
        </span>
      </div>
    </div>
  );
}
