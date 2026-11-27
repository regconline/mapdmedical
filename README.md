# MAPD Medical — Website (Version 1)

Public website for **MAPD Medical**, a general practice led by **Dr Meegashen Narainsamy** at Unit 2, 125 Helen Joseph Road, Glenwood, Durban, 4083.

Built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion and Lucide icons. There is **no database** and no patient-management backend in Version 1.

## Pages

| Route | Purpose |
|---|---|
| `/` | Home: hero, welcome, meet the doctor, featured services, why choose us, R350 fee, medical aids, testimonials (verified only), location map, CTA |
| `/about` | Practice philosophy, mission, approach, Meet Our Doctor (editable profile placeholders), values |
| `/services`, `/services/[slug]` | 12 services, each with a Learn More page and booking CTA |
| `/blog`, `/blog/[slug]` | Health education: featured article, categories, search, reading time, share links, related articles |
| `/contact` | Click-to-call/email, WhatsApp, hours, privacy notice, validated contact form, Google Map, directions |
| `/book-now` | Navitas portal launcher (book / login / register / manage) + interactive **DEMO** portal |
| `/privacy-policy`, `/terms` | POPIA privacy policy and website terms |

Also: floating WhatsApp button, `sitemap.xml`, `robots.txt`, MedicalClinic + Physician JSON-LD, Open Graph image, custom 404 and loading pages, security headers.

## Logo

`public/logo.svg` (full colour), `public/logo-light.svg` (for dark backgrounds) and `public/logo-mark.svg` (shield only) are clean vector redraws of the MAPD Medical logo, with text converted to outlines so they render identically everywhere. `src/components/Logo.tsx` renders the same mark in the site header and footer.

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in values
npm run dev                  # http://localhost:3000
npm run build && npm start   # production build
```

Requires Node.js 18.18+ (20+ recommended).

## Environment variables

| Variable | Required | Description |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Recommended | Live URL, e.g. `https://www.mapdmedical.co.za` — used for canonical URLs, sitemap and OG tags |
| `NEXT_PUBLIC_NAVITAS_PORTAL_URL` | For online booking | Official Navitas booking/portal URL for the practice |
| `NEXT_PUBLIC_NAVITAS_LOGIN_URL` | Optional | Existing-patient login URL (defaults to the portal URL) |
| `NEXT_PUBLIC_NAVITAS_REGISTER_URL` | Optional | New-patient registration URL, if Navitas supports it |
| `NEXT_PUBLIC_NAVITAS_ALLOW_IFRAME` | No (default `false`) | `true` only if Navitas confirms the portal may be embedded |
| `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_KEY` | No | Google Maps Embed API key. Without it a keyless embed is used |
| `RESEND_API_KEY` | For contact form | Resend API key (server-side only) |
| `CONTACT_TO_EMAIL` | Optional | Inbox for enquiries (defaults to dr.narainsamy@mapdmedical.co.za) |
| `CONTACT_FROM_EMAIL` | For contact form | Verified sender, e.g. `MAPD Medical Website <website@mapdmedical.co.za>` |

Never commit `.env.local`. Only `NEXT_PUBLIC_*` values reach the browser.

## Navitas integration

1. Ask the practice / Navitas for the **official patient booking portal URL**.
2. Set `NEXT_PUBLIC_NAVITAS_PORTAL_URL` in Vercel and redeploy. The **Launch Patient Portal** button opens it securely in a new tab.
3. Only if Navitas confirms embedding is supported, set `NEXT_PUBLIC_NAVITAS_ALLOW_IFRAME=true` to show it inside the page as well.
4. Until the URL is set, the page shows WhatsApp and phone booking instead (no dead buttons).

The demo on `/book-now` (`src/components/BookingDemo.tsx`) is separate from the real integration, uses fictional data, and never stores or sends anything. No Navitas API endpoints or credentials are assumed.

## Contact form

The form posts to `src/app/api/contact/route.ts`, which validates input, applies a honeypot and simple rate limit, and sends an email through [Resend](https://resend.com):

1. Create a Resend account and verify the practice domain.
2. Create an API key and set `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` (and `CONTACT_TO_EMAIL` to override the default inbox).
3. Redeploy. If not configured, the form shows a friendly error pointing users to the phone number.

The form asks users not to send medical information, and requires POPIA consent.

## Google Maps

The map and directions work with no key (keyless embed + `google.com/maps/dir` link). For the official Embed API: enable **Maps Embed API** in Google Cloud, create a key restricted to your domain, and set `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_KEY`. To adjust the pin, edit `site.address.full` in `src/lib/site.ts`.

## Editing content

- **Practice details** (phone, email, address, hours, WhatsApp message, fee): `src/lib/site.ts`
- **Opening hours**: currently “please call to confirm” — update `site.hours` once confirmed.
- **Doctor photo**: save as `public/images/dr-narainsamy.jpg` and set `doctorPhoto = "/images/dr-narainsamy.jpg"` in `src/lib/site.ts`.
- **Doctor profile** (qualifications, HPCSA number, interests, biography): the `profile` object in `src/app/about/page.tsx`. Add verified facts only.
- **Testimonials**: `testimonials` in `src/lib/site.ts` — verified, consented testimonials only.
- **Services**: `src/lib/services.ts`
- **Blog**: `src/content/posts.ts`. Sample articles are marked `reviewed: false` and **must be clinically reviewed by Dr Narainsamy before publication** (HPCSA guidelines).

## Deploying to Vercel

1. Push to GitHub (`regconline/mapdmedical`).
2. In Vercel: **Add New → Project → Import** the repo (Next.js is auto-detected).
3. Add the environment variables above, deploy, then add `mapdmedical.co.za` under **Settings → Domains**.

## Compliance notes

- Practice details come from the practice's own poster and brief; no testimonials, outcomes or unverified credentials are published.
- Educational content carries a “not medical advice” notice and emergency numbers (10177 / 112).
- The Navitas demo is labelled DEMO, uses read-only sample data and never collects, stores or sends anything.
