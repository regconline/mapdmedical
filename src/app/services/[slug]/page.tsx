import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CalendarCheck, CheckCircle2, Info, Phone } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { ServiceIcon } from "@/components/ServiceIcon";
import { CtaBand } from "@/components/CtaBand";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { getService, services } from "@/lib/services";
import { site, telLink, whatsappLink } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return pageMeta({ title: `${s.title} in Glenwood, Durban`, description: `${s.short} ${s.title} at MAPD Medical, 125 Helen Joseph Road, Glenwood, Durban. Call ${site.phone.display}.`, path: `/services/${s.slug}` });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const idx = services.findIndex((x) => x.slug === s.slug);
  const others = services.filter((x) => x.slug !== s.slug).slice(idx % 9, (idx % 9) + 3);

  return (
    <>
      <PageHero crumb={s.title} eyebrow="Our Services" title={s.title} intro={s.short} />

      <section className="container grid gap-10 pb-20 lg:grid-cols-[1.5fr_1fr] lg:gap-14">
        <Reveal>
          <div className="flex items-center gap-4">
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-blue text-white"><ServiceIcon icon={s.icon} className="h-8 w-8" /></span>
            <Link href="/services" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue hover:underline"><ArrowLeft className="h-4 w-4" />All services</Link>
          </div>
          <p className="mt-8 text-lg leading-relaxed text-slate-700">{s.description}</p>
          <h2 className="mt-10 text-2xl font-bold">What to expect</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {s.points.map((p) => (
              <li key={p} className="flex items-start gap-3 rounded-2xl bg-brand-light p-4 text-slate-700"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-cyan-dark" />{p}</li>
            ))}
          </ul>
          {s.note && (
            <p className="mt-6 flex gap-3 rounded-2xl border border-brand-blue/15 bg-white p-5 text-[15px] text-slate-600"><Info className="h-5 w-5 shrink-0 text-brand-blue" />{s.note}</p>
          )}
          <p className="mt-6 text-sm text-slate-500">
            This information is general and does not replace a consultation. Treatment depends on an individual clinical assessment, and no outcome can be guaranteed.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="lg:sticky lg:top-28 lg:self-start">
          <div className="overflow-hidden rounded-[28px] bg-brand-navy p-8 text-white">
            <h2 className="text-2xl font-bold text-white">Book this service</h2>
            <p className="mt-2 text-white/75">Consultation fee R350 (cash). Medical aids accepted — please bring your card.</p>
            <div className="mt-6 grid gap-3">
              <Link href="/book-now" className="btn-accent"><CalendarCheck className="h-4 w-4" />Book an Appointment</Link>
              <a href={whatsappLink(`Hello MAPD Medical, I would like to enquire about ${s.title}.`)} target="_blank" rel="noopener noreferrer" className="btn-ghost-light"><WhatsAppIcon className="h-4 w-4" />Enquire on WhatsApp</a>
              <a href={telLink} className="btn-ghost-light"><Phone className="h-4 w-4" />{site.phone.display}</a>
            </div>
          </div>
          <div className="card mt-5 p-6">
            <h3 className="font-bold">Other services</h3>
            <ul className="mt-3 divide-y divide-slate-100">
              {others.map((o) => (
                <li key={o.slug}><Link href={`/services/${o.slug}`} className="group flex items-center justify-between py-3 text-[15px] font-medium text-slate-700 hover:text-brand-blue">{o.title}<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link></li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      <CtaBand />
    </>
  );
}
