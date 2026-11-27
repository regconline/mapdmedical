"use client";
import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { site, telLink } from "@/lib/site";

type Fields = { name: string; phone: string; email: string; subject: string; message: string; consent: boolean; company: string };
const empty: Fields = { name: "", phone: "", email: "", subject: "", message: "", consent: false, company: "" };
const subjects = ["General enquiry", "Appointments", "Medical aid enquiry", "Fees and quotes", "IV therapy or vaccinations", "Medical certificates and documentation", "Other"];

export function validate(f: Fields) {
  const e: Partial<Record<keyof Fields, string>> = {};
  if (f.name.trim().length < 2) e.name = "Please enter your full name.";
  const digits = f.phone.replace(/[\s()-]/g, "");
  if (!/^(\+27|0)\d{9}$/.test(digits)) e.phone = "Enter a valid South African number, e.g. 083 315 5116.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = "Please enter a valid email address.";
  if (!f.subject) e.subject = "Please choose a subject.";
  if (f.message.trim().length < 10) e.message = "Please enter a message (at least 10 characters).";
  if (f.message.length > 2000) e.message = "Please keep your message under 2000 characters.";
  if (!f.consent) e.consent = "Please confirm you agree to the privacy notice.";
  return e;
}

export function ContactForm() {
  const [f, setF] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [serverMsg, setServerMsg] = useState("");

  const set = <K extends keyof Fields>(k: K, v: Fields[K]) => {
    setF((p) => ({ ...p, [k]: v }));
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }));
  };

  async function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    const e = validate(f);
    setErrors(e);
    if (Object.keys(e).length) return;
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(f) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setStatus("success");
      setF(empty);
    } catch (err) {
      setServerMsg(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  }

  const input = (k: keyof Fields) =>
    `w-full rounded-xl border bg-white px-4 py-3 text-[15px] outline-none transition placeholder:text-slate-400 focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/10 ${errors[k] ? "border-red-400" : "border-slate-200"}`;
  const Err = ({ k }: { k: keyof Fields }) => errors[k] ? <p id={`${k}-err`} className="mt-1.5 text-sm text-red-600">{errors[k]}</p> : null;

  return (
    <div className="card relative p-6 md:p-9">
      <AnimatePresence mode="wait">
        {status === "success" ? (
          <motion.div key="ok" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="py-10 text-center" role="status">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-cyan/20 text-brand-cyan-dark"><CheckCircle2 className="h-8 w-8" /></span>
            <h3 className="mt-5 text-2xl font-semibold">Thank you — message sent</h3>
            <p className="mx-auto mt-2 max-w-sm text-slate-600">The practice will get back to you as soon as possible. For urgent matters please call {site.phone.display}.</p>
            <button onClick={() => setStatus("idle")} className="btn-outline mt-6">Send another message</button>
          </motion.div>
        ) : (
          <motion.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onSubmit={onSubmit} noValidate className="space-y-5">
            <div>
              <h2 className="text-2xl font-semibold">Send us a message</h2>
              <p className="mt-1 text-slate-600">For general enquiries only. Fields marked * are required.</p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="name" className="mb-1.5 block text-sm font-semibold">Full name *</label>
                <input id="name" autoComplete="name" value={f.name} onChange={(e) => set("name", e.target.value)} className={input("name")} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-err" : undefined} />
                <Err k="name" />
              </div>
              <div>
                <label htmlFor="phone" className="mb-1.5 block text-sm font-semibold">Phone number *</label>
                <input id="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="e.g. 082 123 4567" value={f.phone} onChange={(e) => set("phone", e.target.value)} className={input("phone")} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "phone-err" : undefined} />
                <Err k="phone" />
              </div>
              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-semibold">Email address *</label>
                <input id="email" type="email" autoComplete="email" value={f.email} onChange={(e) => set("email", e.target.value)} className={input("email")} aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-err" : undefined} />
                <Err k="email" />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="subject" className="mb-1.5 block text-sm font-semibold">Enquiry subject *</label>
                <select id="subject" value={f.subject} onChange={(e) => set("subject", e.target.value)} className={input("subject")} aria-invalid={!!errors.subject} aria-describedby={errors.subject ? "subject-err" : undefined}>
                  <option value="">Select a subject</option>
                  {subjects.map((s) => <option key={s}>{s}</option>)}
                </select>
                <Err k="subject" />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="message" className="mb-1.5 block text-sm font-semibold">Message *</label>
                <textarea id="message" rows={5} value={f.message} onChange={(e) => set("message", e.target.value)} className={input("message")} aria-invalid={!!errors.message} aria-describedby="message-hint" />
                <p id="message-hint" className="mt-1.5 text-xs text-slate-500">Please do not include medical details, symptoms, results or ID numbers. Discuss these with the doctor in person.</p>
                <Err k="message" />
              </div>
              {/* honeypot */}
              <input type="text" tabIndex={-1} autoComplete="off" value={f.company} onChange={(e) => set("company", e.target.value)} className="hidden" aria-hidden="true" />
            </div>
            <div>
              <label className="flex items-start gap-3 text-sm text-slate-600">
                <input type="checkbox" checked={f.consent} onChange={(e) => set("consent", e.target.checked)} className="mt-0.5 h-5 w-5 rounded border-slate-300 accent-brand-blue" />
                <span>I consent to {site.name} using my details to respond to this enquiry, as described in the <Link href="/privacy-policy" className="font-semibold text-brand-blue underline-offset-2 hover:underline">Privacy Policy</Link>. *</span>
              </label>
              <Err k="consent" />
            </div>
            {status === "error" && (
              <div role="alert" className="flex gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                <AlertCircle className="h-5 w-5 shrink-0" />
                <span>{serverMsg} You can also call us on <a href={telLink} className="font-semibold underline">{site.phone.display}</a>.</span>
              </div>
            )}
            <button type="submit" disabled={status === "loading"} className="btn-primary w-full !py-3.5 sm:w-auto">
              {status === "loading" ? <><Loader2 className="h-4 w-4 animate-spin" />Sending…</> : <><Send className="h-4 w-4" />Send message</>}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
