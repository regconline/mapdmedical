"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Phone, CalendarCheck, Mail, MapPin } from "lucide-react";
import { Logo } from "./Logo";
import { mailLink, navLinks, site, telLink } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <div className="hidden bg-brand-navy text-[13px] text-white/80 md:block">
        <div className="container flex h-10 items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5 text-brand-cyan" />{site.address.full}</span>
            <a href={mailLink()} className="flex items-center gap-2 hover:text-white"><Mail className="h-3.5 w-3.5 text-brand-cyan" />{site.email}</a>
          </div>
          <div className="flex items-center gap-5">
            <span className="text-white/60">R350 cash consultation · Medical aids accepted</span>
            <a href={telLink} className="flex items-center gap-2 font-semibold text-white hover:text-brand-cyan">
              <Phone className="h-3.5 w-3.5" />{site.phone.display}
            </a>
          </div>
        </div>
      </div>

      <header className={`sticky top-0 z-40 transition-all duration-300 ${scrolled ? "bg-white/90 shadow-[0_6px_24px_-12px_rgba(23,43,77,0.2)] backdrop-blur-lg" : "bg-white"}`}>
        <div className="container flex h-[78px] items-center justify-between">
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {navLinks.map((l) => (
              <Link key={l.href} href={l.href} aria-current={isActive(l.href) ? "page" : undefined}
                className={`relative rounded-full px-4 py-2 text-[15px] font-medium transition-colors ${isActive(l.href) ? "text-brand-blue" : "text-slate-600 hover:text-brand-blue"}`}>
                {l.label}
                {isActive(l.href) && (
                  <motion.span layoutId="nav-active" className="absolute inset-x-4 -bottom-0.5 h-[3px] rounded-full bg-brand-cyan" transition={{ type: "spring", stiffness: 380, damping: 30 }} />
                )}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link href="/book-now" className={`btn-primary hidden !px-5 !py-2.5 sm:inline-flex ${isActive("/book-now") ? "ring-2 ring-brand-cyan ring-offset-2" : ""}`}>
              <CalendarCheck className="h-4 w-4" /> Book Now
            </Link>
            <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 text-brand-navy lg:hidden">
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div id="mobile-menu" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden border-t border-slate-100 bg-white lg:hidden">
              <nav aria-label="Mobile" className="container flex max-h-[calc(100dvh-78px)] flex-col gap-1 overflow-y-auto py-5">
                {[...navLinks, { href: "/book-now", label: "Book Now" }].map((l, i) => (
                  <motion.div key={l.href} initial={{ x: -12, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.04 * i }}>
                    <Link href={l.href} aria-current={isActive(l.href) ? "page" : undefined}
                      className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-[17px] font-medium ${isActive(l.href) ? "bg-brand-light text-brand-blue" : "text-brand-navy"}`}>
                      {l.label}
                      {isActive(l.href) && <span className="h-2 w-2 rounded-full bg-brand-cyan" />}
                    </Link>
                  </motion.div>
                ))}
                <div className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-100 pt-5">
                  <a href={telLink} className="btn-outline"><Phone className="h-4 w-4" />Call</a>
                  <Link href="/book-now" className="btn-primary"><CalendarCheck className="h-4 w-4" />Book</Link>
                </div>
                <p className="mt-3 px-1 text-sm text-slate-500">R350 cash consultation · Medical aids accepted</p>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
