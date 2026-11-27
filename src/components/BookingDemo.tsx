"use client";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft, ArrowRight, CalendarDays, CalendarPlus, Check, CheckCircle2, Clock, FlaskConical, LayoutDashboard, LogIn, LogOut,
  RotateCcw, User, UserPlus, X, Bell, FileText, Stethoscope,
} from "lucide-react";
import { LogoMark } from "./Logo";
import { services } from "@/lib/services";

/**
 * INTERACTIVE DEMO ONLY — this is not connected to Navitas.
 * All fields are read-only sample data. Nothing is collected, saved or sent.
 */

type Screen = "login" | "register" | "book" | "confirmed" | "dashboard" | "profile";

const SAMPLE = {
  name: "Sample Patient",
  email: "sample.patient@example.com",
  phone: "000 000 0000",
  dob: "01 Jan 1990",
  medicalAid: "Sample Medical Scheme (DEMO)",
  memberNo: "DEMO-000000",
};

const times = ["08:00", "08:30", "09:00", "09:30", "10:30", "11:00", "12:00", "14:00", "14:30", "15:30", "16:00", "17:00"];
const unavailable = new Set(["09:00", "11:00", "14:30"]);

function upcomingDays(n: number) {
  const out: Date[] = [];
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  while (out.length < n) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0) out.push(new Date(d));
  }
  return out;
}
const fmt = (d: Date) => d.toLocaleDateString("en-ZA", { weekday: "short", day: "numeric", month: "short" });

const tabs: { id: Screen; label: string; Icon: typeof LogIn }[] = [
  { id: "login", label: "Login", Icon: LogIn },
  { id: "register", label: "Register", Icon: UserPlus },
  { id: "book", label: "Book", Icon: CalendarPlus },
  { id: "dashboard", label: "Dashboard", Icon: LayoutDashboard },
  { id: "profile", label: "Profile", Icon: User },
];

function Field({ label, value }: { label: string; value: string }) {
  return (
    <label className="block text-sm font-semibold text-slate-700">
      {label}
      <input readOnly value={value} tabIndex={-1} aria-readonly="true" className="mt-1.5 w-full cursor-not-allowed rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 font-normal text-slate-500 outline-none" />
    </label>
  );
}

export function BookingDemo() {
  const [screen, setScreen] = useState<Screen>("login");
  const [step, setStep] = useState(0);
  const [type, setType] = useState("");
  const [date, setDate] = useState<Date | null>(null);
  const [time, setTime] = useState("");
  const [booked, setBooked] = useState<{ type: string; date: Date; time: string; ref: string }[]>([]);
  const [cancelled, setCancelled] = useState<Set<string>>(new Set());
  const days = useMemo(() => upcomingDays(12), []);
  const loggedIn = screen === "dashboard" || screen === "profile" || screen === "book" || screen === "confirmed";

  const sampleUpcoming = useMemo(() => {
    const d = days[6];
    return { type: "General Medical Consultations", date: d, time: "10:30", ref: "DEMO-7Q2KX" };
  }, [days]);
  const upcoming = [...booked, sampleUpcoming].filter((a) => !cancelled.has(a.ref));

  const startBooking = () => { setStep(0); setType(""); setDate(null); setTime(""); setScreen("book"); };
  const confirm = () => {
    if (!date) return;
    setBooked((b) => [{ type, date, time, ref: "DEMO-" + Math.random().toString(36).slice(2, 7).toUpperCase() }, ...b]);
    setScreen("confirmed");
  };
  const reset = () => { setBooked([]); setCancelled(new Set()); setScreen("login"); setStep(0); setType(""); setDate(null); setTime(""); };
  const canNext = [!!type, !!date, !!time, true][step];

  return (
    <div className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-lift">
      <div className="flex items-center justify-center gap-2 bg-amber-400 px-4 py-2.5 text-center text-[13px] font-bold uppercase tracking-wider text-amber-950">
        <FlaskConical className="h-4 w-4 shrink-0" /> DEMO — Sample data only. Not connected to Navitas. Nothing is saved or sent.
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 bg-brand-light px-5 py-4 md:px-8">
        <div className="flex items-center gap-3">
          <LogoMark className="h-10 w-10" />
          <div><p className="font-display font-bold leading-tight text-brand-navy">MAPD Medical · Patient Portal</p><p className="text-xs text-slate-500">Interactive demonstration</p></div>
        </div>
        {loggedIn ? (
          <button onClick={() => setScreen("login")} className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-brand-blue"><LogOut className="h-4 w-4" />Sign out</button>
        ) : (
          <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-500 ring-1 ring-slate-200">Signed out</span>
        )}
      </div>

      <nav aria-label="Demo screens" className="flex gap-1 overflow-x-auto border-b border-slate-100 px-3 py-2 md:px-6">
        {tabs.map(({ id, label, Icon }) => {
          const active = screen === id || (id === "book" && screen === "confirmed");
          return (
            <button key={id} onClick={() => (id === "book" ? startBooking() : setScreen(id))} aria-current={active ? "page" : undefined}
              className={`flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${active ? "bg-brand-blue text-white" : "text-slate-500 hover:bg-brand-light hover:text-brand-blue"}`}>
              <Icon className="h-4 w-4" />{label}
            </button>
          );
        })}
      </nav>

      <div className="relative min-h-[440px] px-5 py-8 md:px-8">
        <AnimatePresence mode="wait">
          <motion.div key={screen + step} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }}>
            {screen === "login" && (
              <div className="mx-auto max-w-sm">
                <h3 className="text-center text-2xl font-bold">Patient login</h3>
                <p className="mt-1 text-center text-sm text-slate-500">Existing patients sign in to manage appointments.</p>
                <div className="mt-6 space-y-4">
                  <Field label="Email address" value={SAMPLE.email} />
                  <Field label="Password" value="••••••••" />
                  <button onClick={() => setScreen("dashboard")} className="btn-primary w-full"><LogIn className="h-4 w-4" />Sign in (demo)</button>
                  <p className="text-center text-sm text-slate-500">New patient? <button onClick={() => setScreen("register")} className="font-semibold text-brand-blue hover:underline">Create an account</button></p>
                </div>
              </div>
            )}

            {screen === "register" && (
              <div className="mx-auto max-w-2xl">
                <h3 className="text-2xl font-bold">New patient registration</h3>
                <p className="mt-1 text-sm text-slate-500">In the live portal, new patients register their details once. Sample values are shown and cannot be edited.</p>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <Field label="Full name" value={SAMPLE.name} />
                  <Field label="Date of birth" value={SAMPLE.dob} />
                  <Field label="Mobile number" value={SAMPLE.phone} />
                  <Field label="Email address" value={SAMPLE.email} />
                  <Field label="Medical aid" value={SAMPLE.medicalAid} />
                  <Field label="Membership number" value={SAMPLE.memberNo} />
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button onClick={() => setScreen("dashboard")} className="btn-primary"><UserPlus className="h-4 w-4" />Register (demo)</button>
                  <button onClick={() => setScreen("login")} className="btn-outline">I already have an account</button>
                </div>
              </div>
            )}

            {screen === "book" && (
              <div>
                <div className="mb-6 flex items-center gap-2">
                  {["Type", "Date", "Time", "Review"].map((s, i) => (
                    <div key={s} className="flex flex-1 items-center gap-2">
                      <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${i < step ? "bg-brand-cyan text-brand-navy" : i === step ? "bg-brand-blue text-white" : "bg-slate-100 text-slate-400"}`}>{i < step ? <Check className="h-4 w-4" /> : i + 1}</span>
                      <span className={`hidden text-sm font-semibold sm:inline ${i <= step ? "text-brand-navy" : "text-slate-400"}`}>{s}</span>
                      {i < 3 && <span className="h-[2px] flex-1 rounded bg-slate-100" />}
                    </div>
                  ))}
                </div>
                {step === 0 && (
                  <>
                    <h3 className="text-xl font-bold">Select an appointment type</h3>
                    <div className="mt-5 grid max-h-[340px] gap-3 overflow-y-auto pr-1 sm:grid-cols-2">
                      {services.map((s) => (
                        <button key={s.slug} onClick={() => setType(s.title)} className={`rounded-2xl border p-4 text-left transition ${type === s.title ? "border-brand-blue bg-brand-light ring-2 ring-brand-blue/20" : "border-slate-200 hover:border-brand-blue/40"}`}>
                          <span className="font-semibold">{s.title}</span>
                          <span className="mt-1 block text-sm text-slate-500">{s.short}</span>
                        </button>
                      ))}
                    </div>
                  </>
                )}
                {step === 1 && (
                  <>
                    <h3 className="text-xl font-bold">Choose a date</h3>
                    <p className="mt-1 text-sm text-slate-500">Sample availability for illustration only.</p>
                    <div className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-6">
                      {days.map((d) => (
                        <button key={d.toISOString()} onClick={() => setDate(d)} className={`rounded-2xl border px-2 py-4 text-center transition ${date?.getTime() === d.getTime() ? "border-brand-blue bg-brand-blue text-white" : "border-slate-200 hover:border-brand-blue/40"}`}>
                          <span className="block text-xs uppercase opacity-70">{d.toLocaleDateString("en-ZA", { weekday: "short" })}</span>
                          <span className="block font-display text-2xl font-bold">{d.getDate()}</span>
                          <span className="block text-xs opacity-70">{d.toLocaleDateString("en-ZA", { month: "short" })}</span>
                        </button>
                      ))}
                    </div>
                  </>
                )}
                {step === 2 && (
                  <>
                    <h3 className="text-xl font-bold">Available time slots</h3>
                    <p className="mt-1 text-sm text-slate-500">{date && fmt(date)} · <span className="font-semibold">SAMPLE SLOTS</span> — greyed slots are shown as taken.</p>
                    <div className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-6">
                      {times.map((t) => {
                        const off = unavailable.has(t);
                        return <button key={t} disabled={off} onClick={() => setTime(t)} className={`rounded-xl border py-3 text-sm font-semibold transition ${off ? "cursor-not-allowed border-slate-100 bg-slate-50 text-slate-300 line-through" : time === t ? "border-brand-blue bg-brand-blue text-white" : "border-slate-200 hover:border-brand-blue/40"}`}>{t}</button>;
                      })}
                    </div>
                  </>
                )}
                {step === 3 && (
                  <>
                    <h3 className="text-xl font-bold">Review your appointment</h3>
                    <dl className="mt-5 divide-y divide-slate-100 rounded-2xl border border-slate-200">
                      {[["Appointment", type], ["Date", date ? fmt(date) : ""], ["Time", time], ["Doctor", "Dr Meegashen Narainsamy"], ["Patient", `${SAMPLE.name} (demo)`], ["Practice", "MAPD Medical, Glenwood"]].map(([k, v]) => (
                        <div key={k} className="flex justify-between gap-4 px-5 py-3.5 text-[15px]"><dt className="text-slate-500">{k}</dt><dd className="text-right font-semibold">{v}</dd></div>
                      ))}
                    </dl>
                  </>
                )}
                <div className="mt-8 flex items-center justify-between">
                  {step > 0 ? <button onClick={() => setStep((s) => s - 1)} className="btn-outline !py-2.5"><ArrowLeft className="h-4 w-4" />Back</button> : <span />}
                  {step < 3
                    ? <button disabled={!canNext} onClick={() => setStep((s) => s + 1)} className="btn-primary !py-2.5">Continue<ArrowRight className="h-4 w-4" /></button>
                    : <button onClick={confirm} className="btn-accent !py-2.5"><Check className="h-4 w-4" />Confirm booking (demo)</button>}
                </div>
              </div>
            )}

            {screen === "confirmed" && booked[0] && (
              <div className="py-4 text-center">
                <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 260, damping: 15 }} className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-brand-cyan text-brand-navy">
                  <CheckCircle2 className="h-10 w-10" />
                </motion.span>
                <h3 className="mt-5 text-2xl font-bold">Appointment confirmed (demo)</h3>
                <p className="mt-2 text-slate-600">Reference <span className="font-mono font-semibold">{booked[0].ref}</span></p>
                <div className="mx-auto mt-5 inline-flex flex-wrap justify-center gap-4 rounded-2xl bg-brand-light px-6 py-4 text-sm">
                  <span className="flex items-center gap-2"><Stethoscope className="h-4 w-4 text-brand-blue" />{booked[0].type}</span>
                  <span className="flex items-center gap-2"><CalendarDays className="h-4 w-4 text-brand-blue" />{fmt(booked[0].date)}</span>
                  <span className="flex items-center gap-2"><Clock className="h-4 w-4 text-brand-blue" />{booked[0].time}</span>
                </div>
                <p className="mx-auto mt-5 max-w-md rounded-xl bg-amber-50 p-3 text-sm font-semibold text-amber-900">This is a demonstration. No appointment has been made.</p>
                <button onClick={() => setScreen("dashboard")} className="btn-primary mt-6"><LayoutDashboard className="h-4 w-4" />Go to dashboard</button>
              </div>
            )}

            {screen === "dashboard" && (
              <div>
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="text-sm text-slate-500">Welcome back,</p>
                    <h3 className="text-2xl font-bold">{SAMPLE.name} <span className="text-base font-semibold text-amber-600">(demo)</span></h3>
                  </div>
                  <button onClick={startBooking} className="btn-primary !py-2.5"><CalendarPlus className="h-4 w-4" />Book appointment</button>
                </div>
                <div className="mt-6 grid gap-4 sm:grid-cols-3">
                  {[
                    { Icon: CalendarDays, k: String(upcoming.length), v: "Upcoming appointments" },
                    { Icon: Bell, k: "1", v: "Reminder enabled" },
                    { Icon: FileText, k: "—", v: "Documents (live portal)" },
                  ].map(({ Icon, k, v }) => (
                    <div key={v} className="rounded-2xl bg-brand-light p-5"><Icon className="h-5 w-5 text-brand-blue" /><p className="mt-3 font-display text-2xl font-bold">{k}</p><p className="text-sm text-slate-500">{v}</p></div>
                  ))}
                </div>
                <h4 className="mt-8 font-bold">Upcoming appointments</h4>
                <ul className="mt-3 space-y-3">
                  {upcoming.length === 0 && <li className="rounded-2xl border border-dashed border-slate-200 p-5 text-center text-sm text-slate-500">No upcoming appointments.</li>}
                  {upcoming.map((a) => (
                    <li key={a.ref} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 p-4">
                      <div className="flex items-center gap-4">
                        <span className="flex h-14 w-14 flex-col items-center justify-center rounded-xl bg-brand-blue text-white"><span className="text-[10px] uppercase">{a.date.toLocaleDateString("en-ZA", { month: "short" })}</span><span className="font-display text-lg font-bold leading-none">{a.date.getDate()}</span></span>
                        <div><p className="font-semibold">{a.type}</p><p className="text-sm text-slate-500">{fmt(a.date)} · {a.time} · Dr Narainsamy</p></div>
                      </div>
                      <div className="flex gap-2">
                        <button onClick={startBooking} className="btn-outline !px-4 !py-2 text-sm">Reschedule</button>
                        <button onClick={() => setCancelled((c) => new Set(c).add(a.ref))} className="btn !px-4 !py-2 text-sm text-red-600 ring-1 ring-red-200 hover:bg-red-50"><X className="h-4 w-4" />Cancel</button>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {screen === "profile" && (
              <div className="mx-auto max-w-2xl">
                <div className="flex items-center gap-4">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-light text-brand-blue"><User className="h-8 w-8" /></span>
                  <div><h3 className="text-2xl font-bold">{SAMPLE.name}</h3><p className="text-sm text-slate-500">Patient profile · sample data</p></div>
                </div>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <Field label="Email address" value={SAMPLE.email} />
                  <Field label="Mobile number" value={SAMPLE.phone} />
                  <Field label="Date of birth" value={SAMPLE.dob} />
                  <Field label="Medical aid" value={SAMPLE.medicalAid} />
                </div>
                <p className="mt-5 rounded-xl bg-amber-50 p-3 text-sm text-amber-900">In the live Navitas portal, patients manage their own details securely. This demo never stores personal information.</p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-between border-t border-slate-100 px-5 py-4 text-sm text-slate-500 md:px-8">
        <span>Demonstration only — use the official portal to book.</span>
        <button onClick={reset} className="inline-flex items-center gap-1.5 font-semibold text-brand-blue hover:underline"><RotateCcw className="h-4 w-4" />Reset demo</button>
      </div>
    </div>
  );
}
