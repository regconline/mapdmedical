"use client";
import { motion, useReducedMotion } from "framer-motion";
import { CreditCard, ShieldCheck, Stethoscope } from "lucide-react";
import { LogoMark, Wordmark } from "./Logo";

/** Branded hero composition — the MAPD shield on a clinical panel, with key practice facts. */
export function HeroVisual() {
  const reduce = useReducedMotion();
  return (
    <div className="relative mx-auto w-full max-w-[500px]">
      <div className="relative aspect-[4/5] sm:aspect-[5/6] overflow-hidden rounded-[36px] bg-gradient-to-br from-brand-navy via-[#103E8C] to-brand-blue shadow-lift">
        <svg className="absolute inset-0 h-full w-full opacity-[0.07]" aria-hidden="true">
          <defs><pattern id="hero-grid" width="44" height="44" patternUnits="userSpaceOnUse"><path d="M19 13h6v6h6v6h-6v6h-6v-6h-6v-6h6z" fill="#fff" /></pattern></defs>
          <rect width="100%" height="100%" fill="url(#hero-grid)" />
        </svg>
        <div aria-hidden className="absolute -right-24 -top-24 h-72 w-72 rounded-full border border-white/10" />
        <div aria-hidden className="absolute -right-10 -top-10 h-44 w-44 rounded-full border border-white/10" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-8 pb-24 text-center">
          <motion.div initial={reduce ? false : { scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="rounded-[28px] bg-white p-4 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.45)]">
            <LogoMark className="h-20 w-20 sm:h-32 sm:w-32" />
          </motion.div>
          <div className="mt-6 sm:mt-7"><Wordmark light size="lg" /></div>
          <p className="mt-4 text-[12px] font-semibold uppercase tracking-[0.28em] text-white/70 sm:text-[13px]">General Practice</p>
        </div>
        <svg className="absolute bottom-16 left-0 w-full" viewBox="0 0 500 60" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 34 H170 L188 34 L200 10 L214 54 L226 24 L236 34 H500" fill="none" stroke="#3CC4F0" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" pathLength={1} className="ecg-draw" />
        </svg>
      </div>

      <motion.div initial={reduce ? false : { y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.7, duration: 0.6 }}
        className="absolute -left-4 top-10 hidden items-center sm:flex gap-3 rounded-2xl bg-white px-4 py-3.5 shadow-lift sm:-left-12">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-light text-brand-blue"><CreditCard className="h-5 w-5" /></span>
        <span>
          <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500">Consultation</span>
          <span className="block font-display text-xl font-extrabold text-brand-navy">R350 <span className="text-xs font-semibold text-slate-500">cash</span></span>
        </span>
      </motion.div>

      <motion.div initial={reduce ? false : { y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.9, duration: 0.6 }}
        className="absolute -right-3 top-[46%] hidden items-center sm:flex gap-3 rounded-2xl bg-white px-4 py-3.5 shadow-lift sm:-right-10">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-cyan/15 text-brand-cyan-dark"><ShieldCheck className="h-5 w-5" /></span>
        <span className="text-sm font-semibold leading-tight text-brand-navy">Medical aids<br /><span className="font-normal text-slate-500">accepted</span></span>
      </motion.div>

      <motion.div initial={reduce ? false : { y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 1.1, duration: 0.6 }}
        className="absolute -bottom-6 left-6 right-6 flex items-center gap-3 rounded-2xl bg-white px-5 py-4 shadow-lift sm:left-10 sm:right-10">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-blue text-white"><Stethoscope className="h-5 w-5" /></span>
        <span>
          <span className="block font-display text-[15px] font-bold text-brand-navy">Dr Meegashen Narainsamy</span>
          <span className="block text-[13px] text-slate-500">General Practitioner</span>
        </span>
      </motion.div>
    </div>
  );
}
