import Link from "next/link";
import {
  CalendarCheck, HeartHandshake, ShieldCheck, Users, Accessibility, Lock, MessageCircleHeart, PencilLine,
  Ear, Search, ClipboardList, RefreshCcw, Target, GraduationCap, BadgeCheck,
} from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { DoctorPortrait } from "@/components/DoctorPortrait";
import { CtaBand } from "@/components/CtaBand";
import { site } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About MAPD Medical & Dr Meegashen Narainsamy",
  description: "Learn about MAPD Medical, a general practice in Glenwood, Durban, and meet Dr Meegashen Narainsamy. Our philosophy, mission and approach to patient-centred care.",
  path: "/about",
});

/**
 * EDITABLE — Dr Narainsamy's verified profile.
 * Leave each value empty until it has been confirmed by the doctor. Empty values show a clear placeholder.
 * Do not publish unverified qualifications, registration numbers, experience or achievements.
 */
const profile = {
  qualifications: "", // e.g. "MBChB (UKZN)"
  hpcsaNumber: "", // e.g. "MP 0000000"
  interests: [] as string[], // e.g. ["Chronic disease management", "Men's health"]
  biography: [] as string[], // paragraphs
};

const values = [
  { icon: HeartHandshake, title: "Compassion", text: "Every patient is treated with kindness, courtesy and respect." },
  { icon: MessageCircleHeart, title: "Clear communication", text: "We explain your health and options in plain language." },
  { icon: Lock, title: "Confidentiality", text: "Your personal and medical information is handled with care and privacy." },
  { icon: Accessibility, title: "Accessibility", text: "Extended hours, clear pricing and a variety of medical aids accepted." },
  { icon: Users, title: "Family-centred", text: "Quality care for you and your family, at every stage of life." },
  { icon: ShieldCheck, title: "Professional standards", text: "Care delivered in line with HPCSA ethical and professional guidelines." },
];

const approach = [
  { icon: Ear, title: "We listen", text: "Time to explain your concerns in your own words." },
  { icon: Search, title: "We assess", text: "A careful, thorough clinical assessment." },
  { icon: ClipboardList, title: "We explain", text: "Clear findings and a plan you understand." },
  { icon: RefreshCcw, title: "We follow up", text: "Continuity of care and referral where needed." },
];

function Placeholder({ children }: { children: React.ReactNode }) {
  return <span className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-brand-blue/30 bg-brand-light px-2.5 py-1 text-sm text-slate-500"><PencilLine className="h-3.5 w-3.5" />{children}</span>;
}

export default function AboutPage() {
  return (
    <>
      <PageHero crumb="About Us" eyebrow="About MAPD Medical" title="Quality care for you and your family"
        intro="A general practice in Glenwood, Durban, built on compassionate care, professional service and a commitment to a healthier tomorrow." />

      {/* PRACTICE */}
      <section className="section pt-4 md:pt-8">
        <div className="container grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <Reveal>
            <span className="eyebrow">Our Practice</span>
            <h2 className="h2 mt-4">Patient-centred general practice in Glenwood</h2>
            <div className="prose-article mt-6">
              <p>
                <strong>MAPD Medical</strong> is a general practice at {site.address.full}, led by <strong>{site.doctor}</strong>. We provide
                a broad range of primary healthcare services — from everyday consultations and chronic condition management to health screening,
                IV therapy, vaccinations and minor procedures.
              </p>
              <h3>Our philosophy</h3>
              <p>
                We believe good healthcare starts with a relationship. Patients should feel heard, respected and properly informed, and should
                leave every consultation understanding their health and the next steps.
              </p>
              <h3>Our approach to general medical care</h3>
              <p>
                As your general practitioner, we look at your health as a whole — not just a single symptom. Where you need further tests or
                specialist input, we refer you and continue to support your care.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="space-y-5">
            <div className="relative overflow-hidden rounded-[28px] bg-brand-navy p-8 text-white md:p-10">
              <div aria-hidden className="absolute -right-12 -top-12 h-44 w-44 rounded-full border-[16px] border-white/5" />
              <Target className="h-9 w-9 text-brand-cyan" />
              <h3 className="mt-5 text-2xl font-bold text-white">Our mission</h3>
              <p className="mt-3 leading-relaxed text-white/80">
                To provide compassionate, professional and accessible healthcare to individuals and families in Glenwood and greater Durban —
                for a healthier tomorrow.
              </p>
            </div>
            <div className="card p-8 md:p-10">
              <HeartHandshake className="h-9 w-9 text-brand-blue" />
              <h3 className="mt-5 text-2xl font-bold">Our commitment</h3>
              <ul className="mt-4 space-y-2.5 text-slate-700">
                {["Respectful, unhurried consultations", "Transparent fees — R350 cash consultation", "A variety of medical aids accepted", "Privacy and confidentiality, in line with POPIA"].map((t) => (
                  <li key={t} className="flex gap-2.5"><BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand-cyan-dark" />{t}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* APPROACH */}
      <section className="section bg-brand-grey">
        <div className="container">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow justify-center">How We Care</span>
            <h2 className="h2 mt-4">Our approach to your care</h2>
          </Reveal>
          <ol className="relative mt-14 grid gap-6 md:grid-cols-4">
            <div aria-hidden className="absolute left-[12%] right-[12%] top-8 hidden h-[2px] bg-gradient-to-r from-brand-blue/20 via-brand-cyan to-brand-blue/20 md:block" />
            {approach.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 0.08} className="relative text-center">
                <li className="list-none">
                  <span className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-full border-4 border-brand-grey bg-brand-blue text-white shadow-lift"><Icon className="h-6 w-6" /></span>
                  <p className="mt-3 text-xs font-bold uppercase tracking-[0.14em] text-brand-cyan-dark">Step {i + 1}</p>
                  <h3 className="mt-1 text-lg font-bold">{title}</h3>
                  <p className="mx-auto mt-1.5 max-w-[220px] text-slate-600">{text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* DOCTOR */}
      <section id="doctor" className="section scroll-mt-20">
        <div className="container grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <div className="relative mx-auto max-w-[440px]">
              <div aria-hidden className="absolute -left-4 -top-4 h-full w-full rounded-[32px] bg-brand-cyan/25" />
              <DoctorPortrait className="relative aspect-[4/5] shadow-lift" />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <span className="eyebrow">Meet Our Doctor</span>
            <h2 className="h2 mt-4">{site.doctor}</h2>
            <p className="mt-2 text-lg font-semibold text-brand-blue">General Practitioner · MAPD Medical</p>
            <dl className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-100 bg-brand-light p-5">
                <dt className="flex items-center gap-2 text-sm font-semibold"><GraduationCap className="h-4 w-4 text-brand-blue" />Qualifications</dt>
                <dd className="mt-2">{profile.qualifications || <Placeholder>To be confirmed</Placeholder>}</dd>
              </div>
              <div className="rounded-2xl border border-slate-100 bg-brand-light p-5">
                <dt className="flex items-center gap-2 text-sm font-semibold"><ShieldCheck className="h-4 w-4 text-brand-blue" />HPCSA registration</dt>
                <dd className="mt-2">{profile.hpcsaNumber || <Placeholder>To be confirmed</Placeholder>}</dd>
              </div>
            </dl>
            <div className="prose-article mt-8">
              <p>
                {site.doctor} leads MAPD Medical with a focus on compassionate, professional and personalised care for patients of all ages.
              </p>
              {profile.biography.map((p) => <p key={p}>{p}</p>)}
            </div>
            {profile.interests.length > 0 && (
              <ul className="mt-2 flex flex-wrap gap-2">
                {profile.interests.map((t) => <li key={t} className="rounded-full bg-brand-light px-3 py-1.5 text-sm font-medium text-brand-blue">{t}</li>)}
              </ul>
            )}
            {profile.biography.length === 0 && (
              <div className="mt-2 flex gap-3 rounded-2xl border border-dashed border-brand-blue/25 bg-brand-light/50 p-5 text-sm text-slate-600">
                <PencilLine className="h-5 w-5 shrink-0 text-brand-blue" />
                <p>A full biography, including qualifications, professional background and areas of interest, will be added here once confirmed by {site.doctorShort}.</p>
              </div>
            )}
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/book-now" className="btn-primary"><CalendarCheck className="h-4 w-4" />Book with {site.doctorShort}</Link>
              <Link href="/services" className="btn-outline">View services</Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* VALUES */}
      <section className="section bg-brand-grey">
        <div className="container">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow justify-center">Our Values</span>
            <h2 className="h2 mt-4">What you can expect from us</h2>
          </Reveal>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {values.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 0.05} className="card p-7 transition-transform duration-300 hover:-translate-y-1">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-blue text-white"><Icon className="h-6 w-6" strokeWidth={1.8} /></span>
                <h3 className="mt-5 text-lg font-bold">{title}</h3>
                <p className="mt-2 leading-relaxed text-slate-600">{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="pt-24" />
      <CtaBand title="We look forward to welcoming you" />
    </>
  );
}
