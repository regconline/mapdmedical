import Link from "next/link";
import { CalendarCheck, Phone } from "lucide-react";
import { Reveal } from "./Reveal";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { site, telLink, whatsappLink } from "@/lib/site";

export function CtaBand({ title = "Ready to see the doctor?", text = "Book online, send us a WhatsApp or call the practice. R350 cash consultation — medical aids accepted." }: { title?: string; text?: string }) {
  return (
    <section className="container pb-24">
      <Reveal className="relative overflow-hidden rounded-[32px] bg-brand-blue px-6 py-14 text-white md:px-14 md:py-16">
        <div aria-hidden className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-white/10" />
        <div aria-hidden className="absolute -bottom-32 right-40 h-72 w-72 rounded-full bg-brand-cyan/25 blur-2xl" />
        <svg aria-hidden className="absolute bottom-0 left-0 w-full" viewBox="0 0 1200 60" preserveAspectRatio="none">
          <path d="M0 50C400 10 800 10 1200 46" fill="none" stroke="#3CC4F0" strokeWidth="3" opacity=".8" />
        </svg>
        <div className="relative grid items-center gap-8 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <h2 className="text-3xl font-semibold text-white md:text-4xl">{title}</h2>
            <p className="mt-4 max-w-xl text-lg text-white/80">{text}</p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Link href="/book-now" className="btn-accent"><CalendarCheck className="h-4 w-4" />Book an Appointment</Link>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-ghost-light"><WhatsAppIcon className="h-4 w-4" />WhatsApp</a>
            <a href={telLink} className="btn-ghost-light"><Phone className="h-4 w-4" />{site.phone.display}</a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
