import Link from "next/link";
import { CalendarCheck, Clock, CreditCard, Mail, MapPin, Navigation, Phone, ShieldAlert, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { ContactForm } from "@/components/ContactForm";
import { MapEmbed } from "@/components/MapEmbed";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { directionsLink, mailLink, site, telLink, whatsappLink } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact & Directions — 125 Helen Joseph Road, Glenwood",
  description: "Contact MAPD Medical at Unit 2, 125 Helen Joseph Road, Glenwood, Durban, 4083. Call or WhatsApp 083 315 5116 or email dr.narainsamy@mapdmedical.co.za.",
  path: "/contact",
});

export default function ContactPage() {
  const items = [
    { icon: MapPin, label: "Physical address", value: site.address.full, href: directionsLink, ext: true },
    { icon: Phone, label: "Telephone", value: site.phone.display, href: telLink },
    { icon: Mail, label: "Email", value: site.email, href: mailLink() },
    { icon: WhatsAppIcon, label: "WhatsApp", value: site.whatsapp.display, href: whatsappLink(), ext: true },
  ];
  return (
    <>
      <PageHero crumb="Contact" eyebrow="Contact Us" title="We're here to help" intro="Call, WhatsApp, email, send a message or visit us at our practice in Glenwood, Durban." />

      <section className="container grid gap-8 pb-20 lg:grid-cols-[1fr_1.25fr] lg:gap-12">
        <Reveal className="space-y-5">
          <div className="card p-7">
            <h2 className="text-xl font-semibold">{site.name}</h2>
            <p className="text-sm text-slate-500">{site.doctor} · General Practitioner</p>
            <ul className="mt-6 space-y-4">
              {items.map(({ icon: Icon, label, value, href, ext }) => (
                <li key={label}>
                  <a href={href} {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="group flex items-center gap-4 rounded-xl p-2 -m-2 transition hover:bg-brand-light">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-light text-brand-blue group-hover:bg-brand-blue group-hover:text-white"><Icon className="h-5 w-5" /></span>
                    <span><span className="block text-xs font-semibold uppercase tracking-wider text-slate-500">{label}</span><span className="break-all font-semibold">{value}</span></span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div id="hours" className="card scroll-mt-28 p-7">
            <h3 className="flex items-center gap-2 font-semibold"><Clock className="h-5 w-5 text-brand-blue" />Opening hours</h3>
            <p className="mt-1 text-sm text-slate-500">We have extended operating hours. Please call to confirm times before visiting.</p>
            <dl className="mt-4 divide-y divide-slate-100">
              {site.hours.map((h) => (
                <div key={h.days} className="flex justify-between gap-4 py-3 text-[15px]"><dt className="text-slate-600">{h.days}</dt><dd className="text-right font-semibold">{h.time}</dd></div>
              ))}
            </dl>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <p className="flex items-center gap-2 rounded-xl bg-brand-cyan/15 px-4 py-3 text-sm font-semibold"><CreditCard className="h-4 w-4 text-brand-cyan-dark" />R350 cash consultation</p>
              <p className="flex items-center gap-2 rounded-xl bg-brand-cyan/15 px-4 py-3 text-sm font-semibold"><ShieldCheck className="h-4 w-4 text-brand-cyan-dark" />Medical aids accepted</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/book-now" className="btn-primary"><CalendarCheck className="h-4 w-4" />Book Now</Link>
            <a href={directionsLink} target="_blank" rel="noopener noreferrer" className="btn-outline"><Navigation className="h-4 w-4" />Get Directions</a>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="space-y-5">
          <div className="flex gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900">
            <ShieldAlert className="h-5 w-5 shrink-0" />
            <p><strong>Privacy notice:</strong> this form is for general enquiries only (appointments, fees, medical aid, directions). Please do not submit sensitive medical information such as symptoms, diagnoses, test results or ID numbers — these are discussed privately during your consultation. Messages are emailed to the practice and are not stored on this website.</p>
          </div>
          <ContactForm />
        </Reveal>
      </section>

      <section className="container pb-24">
        <Reveal><MapEmbed className="h-[420px] md:h-[480px]" /></Reveal>
        <p className="mt-4 text-center text-sm text-slate-500">This form is not for medical emergencies. In an emergency, call 10177 (ambulance) or 112 from a cellphone.</p>
      </section>
    </>
  );
}
