import Link from "next/link";
import { ArrowRight, CalendarCheck, Phone } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { ServiceIcon } from "@/components/ServiceIcon";
import { CtaBand } from "@/components/CtaBand";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { services } from "@/lib/services";
import { telLink, whatsappLink } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Medical Services in Glenwood, Durban",
  description:
    "General consultations, acute and chronic condition management, health screening, family planning, mental health, minor procedures, weight management, IV therapy, flu vaccines, referrals and medical certificates at MAPD Medical, Glenwood.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero crumb="Services" eyebrow="Our Services" title="Care for every stage of life"
        intro="MAPD Medical offers a broad range of general practice services. All care follows a consultation and clinical assessment — contact us if you are unsure whether we can help." />

      <section className="container pb-20">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 3) * 0.06}>
              <article id={s.slug} className="card group flex h-full scroll-mt-28 flex-col p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand-blue/20 hover:shadow-lift">
                <div className="flex items-start justify-between">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-light text-brand-blue transition-colors duration-300 group-hover:bg-brand-blue group-hover:text-white">
                    <ServiceIcon icon={s.icon} className="h-7 w-7" />
                  </span>
                  <span className="font-display text-sm font-bold text-slate-300">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h2 className="mt-6 text-xl font-bold">{s.title}</h2>
                <p className="mt-2 flex-1 leading-relaxed text-slate-600">{s.short}</p>
                <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-5">
                  <Link href={`/services/${s.slug}`} className="btn-outline !px-4 !py-2 text-sm">Learn more <ArrowRight className="h-4 w-4" /></Link>
                  <Link href="/book-now" className="btn-primary !px-4 !py-2 text-sm"><CalendarCheck className="h-4 w-4" />Book</Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 flex flex-col items-start gap-5 rounded-[28px] bg-brand-light p-8 md:flex-row md:items-center md:justify-between md:p-10">
          <div>
            <h2 className="text-2xl font-bold">Not sure which service you need?</h2>
            <p className="mt-2 text-slate-600">Call or WhatsApp the practice and our team will guide you.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={telLink} className="btn-primary"><Phone className="h-4 w-4" />Call us</a>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-outline"><WhatsAppIcon className="h-4 w-4 text-[#25D366]" />WhatsApp</a>
          </div>
        </Reveal>
        <p className="pt-8 text-center text-sm text-slate-500">
          Services are subject to clinical assessment. This website does not provide medical advice. In an emergency, call 10177 or 112.
        </p>
      </section>

      <CtaBand />
    </>
  );
}
