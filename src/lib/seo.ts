import type { Metadata } from "next";
import { site } from "./site";
import { services } from "./services";

export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const url = `${site.url}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title: `${title} | ${site.name}`, description, url, siteName: site.name, locale: "en_ZA", type: "website", images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: `${site.name} — General Practice, Glenwood, Durban` }] },
    twitter: { card: "summary_large_image", title: `${title} | ${site.name}`, description, images: ["/og-image.jpg"] },
  };
}

export function practiceJsonLd() {
  const address = {
    "@type": "PostalAddress",
    streetAddress: `${site.address.unit}, ${site.address.street}`,
    addressLocality: `${site.address.suburb}, ${site.address.city}`,
    postalCode: site.address.postalCode,
    addressRegion: site.address.province,
    addressCountry: site.address.countryCode,
  };
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["MedicalClinic", "LocalBusiness"],
        "@id": `${site.url}/#practice`,
        name: site.name,
        alternateName: site.legalName,
        url: site.url,
        logo: `${site.url}/logo-mark.png`,
        image: `${site.url}/og-image.jpg`,
        description: site.description,
        telephone: site.phone.tel,
        email: site.email,
        address,
        hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address.mapsQuery)}`,
        areaServed: ["Glenwood", "Durban", "Berea", "Umbilo", "KwaZulu-Natal"],
        medicalSpecialty: "PrimaryCare",
        isAcceptingNewPatients: true,
        currenciesAccepted: "ZAR",
        paymentAccepted: "Cash, Medical aid",
        priceRange: "R350 consultation (cash)",
        availableService: services.map((s) => ({ "@type": "MedicalProcedure", name: s.title })),
      },
      {
        "@type": "Physician",
        "@id": `${site.url}/#physician`,
        name: site.doctor,
        url: `${site.url}/about`,
        telephone: site.phone.tel,
        address,
        medicalSpecialty: "PrimaryCare",
        worksFor: { "@id": `${site.url}/#practice` },
      },
    ],
  };
}
