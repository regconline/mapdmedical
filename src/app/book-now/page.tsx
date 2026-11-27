import { CalendarCheck, ExternalLink, LockKeyhole, LogIn, Phone, ShieldCheck, Smartphone, UserPlus, CalendarClock, LayoutDashboard } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { BookingDemo } from "@/components/BookingDemo";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { navitas, site, telLink, whatsappLink } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Book an Appointment — Navitas Patient Portal",
  description: "Book an appointment at MAPD Medical, Glenwood, Durban, through the Navitas patient portal, WhatsApp or by phone on 083 315 5116. R350 cash consultation, medical aids accepted.",
  path: "/book-now",
});

const bookMsg = "Hello MAPD Medical, I would like to make an appointment.";

export default function BookNowPage() {
  const hasPortal = Boolean(navitas.portalUrl);
  const portalActions = [
    { label: "Book an Appointment", desc: "Choose a time that suits you", href: navitas.portalUrl, Icon: CalendarCheck },
    { label: "Existing Patient Login", desc: "Sign in to your patient account", href: navitas.loginUrl, Icon: LogIn },
    { label: "New Patient Registration", desc: "Register your details once", href: navitas.registerUrl, Icon: UserPlus },
    { label: "Manage Appointments", desc: "View, reschedule or cancel", href: navitas.loginUrl, Icon: CalendarClock },
    { label: "Patient Portal", desc: "Access your patient dashboard", href: navitas.portalUrl, Icon: LayoutDashboard },
  ].filter((a) => a.href);

  return (
    <>
      <PageHero crumb="Book Now" eyebrow="Book an Appointment" title="Book your visit online"
        intro="MAPD Medical uses the Navitas patient management system. Use the secure patient portal, or contact the practice directly to book." />

      <section className="container pb-20">
        <Reveal className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-brand-navy to-brand-blue p-8 text-white md:p-12">
            <div aria-hidden className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10" />
            <div aria-hidden className="absolute -bottom-20 right-24 h-56 w-56 rounded-full bg-brand-cyan/25 blur-2xl" />
            <span className="relative inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider"><LockKeyhole className="h-3.5 w-3.5" />Official patient portal</span>
            <h2 className="relative mt-5 text-3xl font-bold text-white md:text-4xl">Navitas Patient Portal</h2>
            <p className="relative mt-4 max-w-lg text-lg text-white/80">
              Book, sign in and manage your appointments through the practice&apos;s Navitas system. The portal opens securely on the official Navitas website in a new tab.
            </p>
            {hasPortal ? (
              <div className="relative mt-8 grid gap-3 sm:grid-cols-2">
                {portalActions.map(({ label, desc, href, Icon }, i) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                    className={`group flex items-center gap-3 rounded-2xl p-4 transition ${i === 0 ? "bg-brand-cyan text-brand-navy hover:bg-[#62D0F4] sm:col-span-2" : "bg-white/10 ring-1 ring-white/20 hover:bg-white/15"}`}>
                    <Icon className="h-6 w-6 shrink-0" />
                    <span className="flex-1"><span className="block font-semibold">{label}</span><span className={`text-sm ${i === 0 ? "text-brand-navy/70" : "text-white/70"}`}>{desc}</span></span>
                    <ExternalLink className="h-4 w-4 opacity-70" />
                  </a>
                ))}
              </div>
            ) : (
              <div className="relative mt-8 max-w-lg rounded-2xl bg-white/10 p-5 ring-1 ring-white/20">
                <p className="font-semibold">Online booking through Navitas is being set up.</p>
                <p className="mt-1 text-sm text-white/80">Until the portal link is live, please book by WhatsApp or phone — we&apos;ll confirm your appointment with you.</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <a href={whatsappLink(bookMsg)} target="_blank" rel="noopener noreferrer" className="btn-accent !py-2.5"><WhatsAppIcon className="h-4 w-4" />Book via WhatsApp</a>
                  <a href={telLink} className="btn-ghost-light !py-2.5"><Phone className="h-4 w-4" />{site.phone.display}</a>
                </div>
              </div>
            )}
            <ul className="relative mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/80">
              <li className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-brand-cyan" />Secure, encrypted connection</li>
              <li className="flex items-center gap-2"><Smartphone className="h-4 w-4 text-brand-cyan" />Works on mobile</li>
            </ul>
          </div>
          <div className="card flex flex-col gap-6 p-8">
            <div>
              <h2 className="text-xl font-bold">Prefer to book directly?</h2>
              <p className="mt-2 text-slate-600">Contact the practice and we&apos;ll find a time for you.</p>
            </div>
            <div className="space-y-3">
              <a href={whatsappLink(bookMsg)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-2xl border border-slate-100 p-4 transition hover:border-brand-blue/30 hover:bg-brand-light">
                <WhatsAppIcon className="h-7 w-7 text-[#25D366]" /><span><span className="block font-semibold">WhatsApp</span><span className="text-sm text-slate-500">{site.whatsapp.display}</span></span>
              </a>
              <a href={telLink} className="flex items-center gap-4 rounded-2xl border border-slate-100 p-4 transition hover:border-brand-blue/30 hover:bg-brand-light">
                <Phone className="h-7 w-7 text-brand-blue" /><span><span className="block font-semibold">Call the practice</span><span className="text-sm text-slate-500">{site.phone.display}</span></span>
              </a>
            </div>
            <div className="mt-auto rounded-2xl bg-brand-light p-5 text-sm text-slate-600">
              <p className="font-semibold text-brand-navy">Before your visit</p>
              <p className="mt-1">Consultation fee R350 (cash). Medical aids accepted — please bring your medical aid card and/or details, and your ID.</p>
            </div>
          </div>
        </Reveal>

        {hasPortal && navitas.allowIframe && (
          <Reveal className="mt-10">
            <div className="overflow-hidden rounded-[28px] border border-slate-200 shadow-card">
              <iframe src={navitas.portalUrl} title="Navitas patient portal" className="h-[760px] w-full border-0" loading="lazy" allow="clipboard-write" />
            </div>
          </Reveal>
        )}
      </section>

      <section className="section bg-brand-grey">
        <div className="container">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow justify-center">Interactive Demo</span>
            <h2 className="h2 mt-4">Preview the patient portal</h2>
            <p className="lead mt-4">
              Explore login, registration, booking, your dashboard and profile. This is a <strong>demonstration only</strong> — it uses sample data,
              is not connected to Navitas and does not collect or save any information.
            </p>
          </Reveal>
          <Reveal className="mx-auto mt-12 max-w-4xl"><BookingDemo /></Reveal>
        </div>
      </section>
    </>
  );
}
