/**
 * Central practice configuration.
 * Practice details come from the verified MAPD Medical poster and the brief supplied by the practice.
 * Edit here once and every page, the footer and the structured data update.
 */

export const site = {
  name: "MAPD Medical",
  legalName: "MAPD Medical General Practice",
  shortName: "MAPD Medical",
  tagline: "Quality care for you and your family",
  doctor: "Dr Meegashen Narainsamy",
  doctorShort: "Dr Narainsamy",
  /** Leave empty until verified qualifications are supplied by the practice. */
  qualifications: "",
  role: "General Practitioner",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://mapdmedical.vercel.app").replace(/\/$/, ""),
  description:
    "MAPD Medical is a general practice in Glenwood, Durban, led by Dr Meegashen Narainsamy. Consultations, chronic condition management, health screening, family planning, IV therapy, vaccinations and more. R350 cash consultation. Medical aids accepted.",
  address: {
    unit: "Unit 2",
    street: "125 Helen Joseph Road",
    suburb: "Glenwood",
    city: "Durban",
    postalCode: "4083",
    province: "KwaZulu-Natal",
    country: "South Africa",
    countryCode: "ZA",
    lines: ["Unit 2, 125 Helen Joseph Road", "Glenwood, Durban, 4083"],
    full: "Unit 2, 125 Helen Joseph Road, Glenwood, Durban, 4083",
    mapsQuery: "125 Helen Joseph Road, Glenwood, Durban, 4083, South Africa",
  },
  phone: { display: "083 315 5116", tel: "+27833155116" },
  email: "dr.narainsamy@mapdmedical.co.za",
  whatsapp: {
    display: "083 315 5116",
    number: "27833155116",
    message: "Hello MAPD Medical, I would like to enquire about an appointment.",
  },
  fee: { amount: "R350", label: "Consultation fee", note: "Cash payment" },
  /**
   * Opening hours — EDIT once confirmed by the practice.
   * The practice has announced extended operating hours; the exact times are not yet verified.
   */
  hours: [
    { days: "Monday – Friday", time: "Extended hours — please call to confirm" },
    { days: "Saturday", time: "Please call to confirm" },
    { days: "Sunday & public holidays", time: "Please call to confirm" },
  ],
} as const;

export const whatsappLink = (message: string = site.whatsapp.message) =>
  `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message)}`;

export const telLink = `tel:${site.phone.tel}`;
export const mailLink = (subject = "Enquiry from the MAPD Medical website") => `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;

const mapsQuery = encodeURIComponent(site.address.mapsQuery);
export const directionsLink = `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`;
export const mapsSearchLink = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;

export const mapEmbedSrc = () => {
  const key = process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_KEY;
  return key
    ? `https://www.google.com/maps/embed/v1/place?key=${key}&q=${mapsQuery}&zoom=16`
    : `https://www.google.com/maps?q=${mapsQuery}&z=16&output=embed`;
};

/**
 * Navitas patient portal — set these in the environment once the practice supplies its official links.
 * Buttons only appear as live links when a URL is set; otherwise the page offers phone/WhatsApp booking.
 */
export const navitas = {
  portalUrl: process.env.NEXT_PUBLIC_NAVITAS_PORTAL_URL || "",
  loginUrl: process.env.NEXT_PUBLIC_NAVITAS_LOGIN_URL || process.env.NEXT_PUBLIC_NAVITAS_PORTAL_URL || "",
  registerUrl: process.env.NEXT_PUBLIC_NAVITAS_REGISTER_URL || "",
  allowIframe: process.env.NEXT_PUBLIC_NAVITAS_ALLOW_IFRAME === "true",
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
] as const;

/**
 * Doctor portrait. Place the supplied photograph at /public/images/dr-narainsamy.jpg
 * and set this to "/images/dr-narainsamy.jpg". While empty, a branded placeholder is shown.
 */
export const doctorPhoto: string = "";

/**
 * Verified patient testimonials only. Add an entry only with the patient's written consent.
 * While empty, the homepage shows an invitation to share feedback instead.
 */
export const testimonials: { quote: string; name: string }[] = [];
