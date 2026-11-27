import { NextResponse } from "next/server";

export const runtime = "nodejs";

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

// Basic in-memory rate limit (per server instance)
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const s = (k: string, max: number) => String(body[k] ?? "").trim().slice(0, max);
  const name = s("name", 120), phone = s("phone", 30), email = s("email", 160), subject = s("subject", 80), message = s("message", 2000);

  // Honeypot — silently accept bots
  if (s("company", 100)) return NextResponse.json({ ok: true });

  if (name.length < 2 || !/^(\+27|0)\d{9}$/.test(phone.replace(/[\s()-]/g, "")) || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || !subject || message.length < 10 || body.consent !== true) {
    return NextResponse.json({ error: "Please check the form and try again." }, { status: 422 });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) return NextResponse.json({ error: "Too many messages. Please try again later." }, { status: 429 });

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL || "dr.narainsamy@mapdmedical.co.za";
  const from = process.env.CONTACT_FROM_EMAIL || "MAPD Medical Website <onboarding@resend.dev>";
  if (!apiKey) {
    console.error("Contact form not configured: set RESEND_API_KEY (and optionally CONTACT_TO_EMAIL)");
    return NextResponse.json({ error: "Online messages are temporarily unavailable." }, { status: 503 });
  }

  const html = `<h2>New website enquiry</h2>
<p><strong>Name:</strong> ${esc(name)}<br/><strong>Phone:</strong> ${esc(phone)}<br/><strong>Email:</strong> ${esc(email)}<br/><strong>Subject:</strong> ${esc(subject)}</p>
<p><strong>Message:</strong><br/>${esc(message).replace(/\n/g, "<br/>")}</p>
<p style="color:#64748b;font-size:12px">Sender consented to the website privacy notice. Sent from the MAPD Medical website contact form.</p>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: to.split(",").map((t) => t.trim()), reply_to: email, subject: `Website enquiry: ${subject} — ${name}`, html }),
  });
  if (!res.ok) {
    console.error("Resend error", res.status, await res.text().catch(() => ""));
    return NextResponse.json({ error: "We couldn't send your message right now." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
