import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Reveal } from "./Reveal";

export function PageHero({ eyebrow, title, intro, crumb }: { eyebrow: string; title: string; intro?: string; crumb: string }) {
  return (
    <section className="relative overflow-hidden bg-brand-light">
      <div aria-hidden className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-brand-blue/10 blur-3xl" />
      <div aria-hidden className="absolute -bottom-40 left-1/3 h-80 w-80 rounded-full bg-brand-cyan/15 blur-3xl" />
      <div className="container relative py-16 md:py-24">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-sm text-slate-500">
          <Link href="/" className="hover:text-brand-blue">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-brand-navy" aria-current="page">{crumb}</span>
        </nav>
        <Reveal>
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.1] md:text-[3.25rem]">{title}</h1>
          {intro && <p className="lead mt-5 max-w-2xl">{intro}</p>}
        </Reveal>
      </div>
      <svg className="absolute bottom-0 left-0 w-full text-white" viewBox="0 0 1440 48" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 48h1440V20C1000 52 500 52 0 14z" fill="currentColor" />
        <path d="M0 14C500 52 1000 52 1440 20" fill="none" stroke="#3CC4F0" strokeWidth="3" />
      </svg>
    </section>
  );
}
