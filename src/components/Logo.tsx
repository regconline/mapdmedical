import Link from "next/link";
import { useId } from "react";
import { site } from "@/lib/site";

/** Vector redraw of the MAPD Medical shield mark: shield, medical cross, heart and pulse line. */
export function LogoMark({ className = "h-11 w-11" }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`mg-${id}`} x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0" stopColor="#1A6FE0" />
          <stop offset="1" stopColor="#0B2E6B" />
        </linearGradient>
      </defs>
      <path d="M60 6 L102 20 V56 C102 84 84 104 60 114 C36 104 18 84 18 56 V20 Z" fill={`url(#mg-${id})`} />
      <path d="M60 14 L95 25.5 V56 C95 79 80 96 60 105 C40 96 25 79 25 56 V25.5 Z" fill="none" stroke="#3CC4F0" strokeWidth="2" />
      <path d="M52 30 h16 v16 h16 v16 h-16 v16 h-16 v-16 h-16 v-16 h16 z" fill="#FFFFFF" stroke="#FFFFFF" strokeWidth="3" strokeLinejoin="round" />
      <path d="M60 61.5 C55 57.5 51.5 55 51.5 51.2 C51.5 48.6 53.5 46.8 55.9 46.8 C57.6 46.8 59.1 47.8 60 49.2 C60.9 47.8 62.4 46.8 64.1 46.8 C66.5 46.8 68.5 48.6 68.5 51.2 C68.5 55 65 57.5 60 61.5 Z" fill="#1A6FE0" />
      <path d="M42 89 H51 L55 82.5 L60 95.5 L64 86.5 L67 89 H78" fill="none" stroke="#3CC4F0" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Wordmark({ light = false, size = "md" }: { light?: boolean; size?: "md" | "lg" }) {
  const big = size === "lg";
  return (
    <span className="flex flex-col items-center leading-none">
      <span className={`font-display font-extrabold tracking-[0.02em] ${big ? "text-5xl" : "text-[25px]"} ${light ? "text-white" : "text-brand-navy"}`}>MAPD</span>
      <span className={`flex items-center ${big ? "mt-2 gap-3" : "mt-[3px] gap-1.5"}`}>
        <span className={`h-[2px] rounded-full bg-brand-cyan ${big ? "w-6" : "w-2.5"}`} />
        <span className={`font-display font-bold ${big ? "text-lg tracking-[0.32em]" : "text-[9.5px] tracking-[0.3em]"} ${light ? "text-brand-cyan" : "text-brand-blue"}`}>MEDICAL</span>
        <span className={`h-[2px] rounded-full bg-brand-cyan ${big ? "w-6" : "w-2.5"}`} />
      </span>
    </span>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-2.5" aria-label={`${site.name} — home`}>
      <LogoMark className="h-12 w-12 shrink-0 transition-transform duration-300 group-hover:scale-105" />
      <Wordmark light={light} />
    </Link>
  );
}
