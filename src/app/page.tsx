import Link from "next/link";
import {
  ArrowRight, CalendarCheck, Clock, HeartHandshake, MapPin, MessagesSquare, Phone, Mail, Navigation,
  ShieldCheck, Users, Wallet, CheckCircle2, Quote, Stethoscope, Sparkles, CreditCard,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { DoctorPortrait } from "@/components/DoctorPortrait";
import { ServiceIcon } from "@/components/ServiceIcon";
import { MapEmbed } from "@/components/MapEmbed";
import { CtaBand } from "@/components/CtaBand";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { HeroMotion } from "@/components/HeroMotion";
import { HeroVisual } from "@/components/HeroVisual";
import { LogoMark } from "@/components/Logo";
import { services } from "@/lib/services";
import { site, telLink, whatsappLink, directionsLink, mailLink, testimonials } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "GP in Glenwood, Durban — Dr Meegashen Narainsamy",
  description:
    "MAPD Medical is a general practice at 125 Helen Joseph Road, Glenwood, Durban, led by Dr Meegashen Narainsamy. R350 cash consultation, medical aids accepted. Call 083 315 5116.",
  path: "/",
});

const featured = services.slice(0, 6);

const why = [
  { icon: HeartHandshake, title: "Compassionate, personal care", text: "Time to listen, examine properly and explain your health in plain language." },
  { icon: Wallet, title: "Transparent pricing", text: "A clear R350 cash consultation fee, so you know what to expect." },
  { icon: ShieldCheck, title: "Medical aids accepted", text: "We accept a variety of medical aids — bring your card or details with you." },
  { icon: Users, title: "Care for every stage of life", text: "Quality care for you and your family, from young adults to seniors." },
  { icon: Stethoscope, title: "Broad range of services", text: "From consultations and chronic care to IV therapy and vaccinations." },
  { icon: MessagesSquare, title: "Easy to reach", text: "Call, WhatsApp, email or book online — whatever suits you best." },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-light via-white to-white">
        <div aria-hidden className="absolute -right-40 top-10 h-[520px] w-[520px] rounded-full bg-brand-blue/[0.07] blur-3xl" />
        <div aria-hidden className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-brand-cyan/15 blur-3xl" />
        <div className="container relative grid items-center gap-16 pb-20 pt-12 md:pt-16 lg:grid-cols-[1.1fr_1fr] lg:pb-28 lg:pt-20">
          <HeroMotion>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-brand-blue/15 bg-white py-1.5 pl-1.5 pr-4 text-[13px] font-semibold text-brand-blue shadow-sm">
              <LogoMark className="h-7 w-7" /> MAPD Medical · General Practice, Glenwood
            </span>
            <h1 className="mt-7 text-[2.7rem] font-extrabold leading-[1.04] sm:text-5xl lg:text-[4.1rem]">
              Your Health,
              <span className="relative block text-brand-blue">
                Our Priority.
                <svg aria-hidden className="absolute -bottom-3 left-0 h-4 w-[62%]" viewBox="0 0 300 16" preserveAspectRatio="none">
                  <path d="M2 12C80 2 200 2 298 9" fill="none" stroke="#3CC4F0" strokeWidth="5" strokeLinecap="round" />
                </svg>
              </span>
            </h1>
            <p className="lead mt-8 max-w-xl">
              Compassionate care, professional service, for a healthier tomorrow. Led by {site.doctor} in Glenwood, Durban.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/book-now" className="btn-primary !px-7 !py-3.5"><CalendarCheck className="h-5 w-5" />Book an Appointment</Link>
              <Link href="/services" className="btn-outline !px-7 !py-3.5">Explore Our Services <ArrowRight className="h-4 w-4" /></Link>
            </div>
            <ul className="mt-10 grid gap-3 sm:grid-cols-3">
              {[
                { icon: CreditCard, label: "R350 cash consultation" },
                { icon: ShieldCheck, label: "Medical aids accepted" },
                { icon: Clock, label: "Extended operating hours" },
              ].map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white/80 px-4 py-3 text-sm font-semibold shadow-sm backdrop-blur">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-cyan/15 text-brand-cyan-dark"><Icon className="h-[18px] w-[18px]" /></span>
                  {label}
                </li>
              ))}
            </ul>
          </HeroMotion>
          <HeroMotion delay={0.15}><HeroVisual /></HeroMotion>
        </div>
      </section>

      {/* WELCOME */}
      <section className="section pt-12 md:pt-16">
        <div className="container grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <span className="eyebrow">Welcome</span>
            <h2 className="h2 mt-4">Welcome to MAPD Medical</h2>
            <p className="lead mt-5">
              MAPD Medical is a general practice in Glenwood, Durban, offering quality care for you and your family. We combine a professional,
              thorough approach with the warmth and personal attention every patient deserves.
            </p>
            <p className="mt-4 leading-relaxed text-slate-600">
              Whether you need a consultation for a new illness, ongoing support for a chronic condition, a health screening, a flu vaccine or a
              medical certificate, our practice is here to help — with clear pricing and a variety of medical aids accepted.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/about" className="btn-primary">About the practice <ArrowRight className="h-4 w-4" /></Link>
              <Link href="/contact" className="btn-outline">Contact us</Link>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="grid gap-4 sm:grid-cols-2">
            {[
              { k: "12", v: "Services under one roof" },
              { k: "R350", v: "Cash consultation fee" },
              { k: "Glenwood", v: "125 Helen Joseph Road" },
              { k: "All ages", v: "Care for every stage of life" },
            ].map((x, i) => (
              <div key={x.v} className={`rounded-3xl p-7 ${i === 1 ? "bg-brand-navy text-white" : i === 2 ? "bg-brand-blue text-white" : "bg-brand-light"}`}>
                <p className={`font-display text-3xl font-extrabold ${i === 1 || i === 2 ? "text-white" : "text-brand-navy"}`}>{x.k}</p>
                <p className={`mt-2 text-[15px] ${i === 1 || i === 2 ? "text-white/75" : "text-slate-600"}`}>{x.v}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* MEET THE DOCTOR */}
      <section className="section relative overflow-hidden bg-brand-navy text-white">
        <div aria-hidden className="absolute -left-40 top-0 h-[480px] w-[480px] rounded-full bg-brand-blue/30 blur-3xl" />
        <div className="container relative grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal className="mx-auto w-full max-w-[400px]">
            <DoctorPortrait className="aspect-[4/5] ring-8 ring-white/5" />
          </Reveal>
          <Reveal delay={0.1}>
            <span className="eyebrow !text-brand-cyan">Meet the Doctor</span>
            <h2 className="h2 mt-4 !text-white">{site.doctor}</h2>
            <p className="mt-2 text-lg font-medium text-brand-cyan">General Practitioner · MAPD Medical</p>
            <p className="mt-6 text-lg leading-relaxed text-white/75">
              {site.doctor} leads MAPD Medical with a commitment to compassionate, professional and personalised care. Patients can expect
              to be listened to, examined thoroughly and given a clear explanation of their health and the next steps.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/about#doctor" className="btn-accent">Meet {site.doctorShort} <ArrowRight className="h-4 w-4" /></Link>
              <Link href="/book-now" className="btn-ghost-light"><CalendarCheck className="h-4 w-4" />Book Now</Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section bg-brand-grey">
        <div className="container">
          <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <span className="eyebrow">Our Services</span>
              <h2 className="h2 mt-4">Comprehensive care for everyday health</h2>
              <p className="lead mt-4">A selection of the services offered at MAPD Medical.</p>
            </div>
            <Link href="/services" className="btn-outline shrink-0">View all 12 services <ArrowRight className="h-4 w-4" /></Link>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((s, i) => (
              <Reveal key={s.slug} delay={i * 0.05}>
                <Link href={`/services/${s.slug}`} className="card group flex h-full flex-col p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand-blue/20 hover:shadow-lift">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-light text-brand-blue transition-colors duration-300 group-hover:bg-brand-blue group-hover:text-white">
                    <ServiceIcon icon={s.icon} className="h-7 w-7" />
                  </span>
                  <h3 className="mt-6 text-xl font-bold">{s.title}</h3>
                  <p className="mt-2 flex-1 leading-relaxed text-slate-600">{s.short}</p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue">
                    Learn more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="section">
        <div className="container grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <Reveal>
            <span className="eyebrow">Why Choose MAPD Medical?</span>
            <h2 className="h2 mt-4">Professional care with a personal touch</h2>
            <p className="lead mt-5">What you can expect every time you visit us.</p>
            <Link href="/book-now" className="btn-primary mt-8"><CalendarCheck className="h-4 w-4" />Book an Appointment</Link>
          </Reveal>
          <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
            {why.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 0.05} className="flex gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-cyan/15 text-brand-cyan-dark"><Icon className="h-6 w-6" strokeWidth={1.8} /></span>
                <div>
                  <h3 className="text-lg font-bold">{title}</h3>
                  <p className="mt-1.5 leading-relaxed text-slate-600">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FEE + MEDICAL AIDS */}
      <section className="section bg-brand-light">
        <div className="container grid gap-6 lg:grid-cols-2">
          <Reveal className="relative overflow-hidden rounded-[28px] bg-brand-navy p-8 text-white md:p-12">
            <div aria-hidden className="absolute -right-16 -top-16 h-56 w-56 rounded-full border-[18px] border-white/5" />
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-cyan">Consultation fee</p>
            <p className="mt-4 font-display text-7xl font-extrabold tracking-tight text-white md:text-8xl">R350</p>
            <p className="mt-2 text-lg font-semibold text-white/85">Cash payment</p>
            <p className="mt-5 max-w-md leading-relaxed text-white/70">
              A standard general consultation for private (cash) patients. Procedures, medication, vaccines and IV therapy are charged separately —
              please ask the practice for a quote.
            </p>
            <Link href="/book-now" className="btn-accent mt-8"><CalendarCheck className="h-4 w-4" />Book a consultation</Link>
          </Reveal>
          <Reveal delay={0.1} className="card flex flex-col p-8 md:p-12">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-blue text-white"><ShieldCheck className="h-7 w-7" /></span>
            <h2 className="mt-6 text-3xl font-bold">We accept a variety of medical aids</h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              Benefits differ between schemes and plans, so please contact the practice to confirm before your visit.
            </p>
            <ul className="mt-6 space-y-3">
              {["Please bring your medical aid card and/or details with you", "Bring your ID document to your first visit", "Cash patients are welcome"].map((t) => (
                <li key={t} className="flex items-start gap-3 text-slate-700"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-cyan-dark" />{t}</li>
              ))}
            </ul>
            <div className="mt-auto flex flex-wrap gap-3 pt-8">
              <a href={telLink} className="btn-primary !py-2.5"><Phone className="h-4 w-4" />Confirm your scheme</a>
              <a href={whatsappLink("Hello MAPD Medical, do you accept my medical aid? My scheme and plan are: ")} target="_blank" rel="noopener noreferrer" className="btn-outline !py-2.5"><WhatsAppIcon className="h-4 w-4 text-[#25D366]" />Ask on WhatsApp</a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section">
        <div className="container">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow justify-center">Patient Feedback</span>
            <h2 className="h2 mt-4">What our patients say</h2>
          </Reveal>
          {testimonials.length > 0 ? (
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {testimonials.map((t, i) => (
                <Reveal key={t.name} delay={i * 0.06} className="card p-7">
                  <Quote className="h-8 w-8 text-brand-cyan" />
                  <p className="mt-4 leading-relaxed text-slate-700">{t.quote}</p>
                  <p className="mt-5 font-semibold text-brand-navy">{t.name}</p>
                </Reveal>
              ))}
            </div>
          ) : (
            <Reveal className="mx-auto mt-10 max-w-3xl rounded-[28px] border border-dashed border-brand-blue/25 bg-brand-light/60 p-8 text-center md:p-12">
              <Sparkles className="mx-auto h-8 w-8 text-brand-blue" />
              <p className="mt-4 text-lg leading-relaxed text-slate-700">
                We only publish genuine feedback shared with us by patients, with their permission. Visited MAPD Medical recently? We would love to hear about your experience.
              </p>
              <a href={whatsappLink("Hello MAPD Medical, I would like to share feedback about my visit: ")} target="_blank" rel="noopener noreferrer" className="btn-outline mt-6"><WhatsAppIcon className="h-4 w-4 text-[#25D366]" />Share your feedback</a>
            </Reveal>
          )}
        </div>
      </section>

      {/* LOCATION */}
      <section className="section bg-brand-grey">
        <div className="container grid items-center gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <Reveal>
            <span className="eyebrow">Practice Location</span>
            <h2 className="h2 mt-4">Visit us in Glenwood</h2>
            <ul className="mt-8 space-y-5">
              <li className="flex gap-4"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-brand-blue shadow-sm"><MapPin className="h-5 w-5" /></span><span><span className="block font-semibold">Address</span><span className="text-slate-600">{site.address.lines[0]}<br />{site.address.lines[1]}</span></span></li>
              <li className="flex gap-4"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-brand-blue shadow-sm"><Phone className="h-5 w-5" /></span><span><span className="block font-semibold">Phone &amp; WhatsApp</span><a href={telLink} className="text-slate-600 hover:text-brand-blue">{site.phone.display}</a></span></li>
              <li className="flex gap-4"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-brand-blue shadow-sm"><Mail className="h-5 w-5" /></span><span><span className="block font-semibold">Email</span><a href={mailLink()} className="break-all text-slate-600 hover:text-brand-blue">{site.email}</a></span></li>
              <li className="flex gap-4"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-brand-blue shadow-sm"><Clock className="h-5 w-5" /></span><span><span className="block font-semibold">Opening hours</span><span className="text-slate-600">Extended operating hours — <Link href="/contact#hours" className="font-semibold text-brand-blue">see hours</Link></span></span></li>
            </ul>
            <a href={directionsLink} target="_blank" rel="noopener noreferrer" className="btn-primary mt-8"><Navigation className="h-4 w-4" />Get Directions</a>
          </Reveal>
          <Reveal delay={0.1}><MapEmbed className="h-[340px] md:h-[440px]" /></Reveal>
        </div>
      </section>

      <div className="pt-24" />
      <CtaBand />
    </>
  );
}
