import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { MotionProvider } from "@/components/MotionProvider";
import { JsonLd } from "@/components/JsonLd";
import { practiceJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";

const sans = localFont({ src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2", variable: "--font-sans", display: "swap", weight: "100 900" });
const display = localFont({ src: "../../node_modules/@fontsource-variable/montserrat/files/montserrat-latin-wght-normal.woff2", variable: "--font-display", display: "swap", weight: "100 900" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | GP in Glenwood, Durban`, template: `%s | ${site.name} — GP Glenwood, Durban` },
  description: site.description,
  applicationName: site.name,
  keywords: ["GP in Glenwood Durban", "MAPD Medical Durban", "General Practitioner Glenwood", "Doctor in Glenwood", "Medical Practice in Durban", "Dr Meegashen Narainsamy", "IV therapy Durban", "Flu vaccination Glenwood"],
  openGraph: { siteName: site.name, locale: "en_ZA", type: "website", images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: site.name }] },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
  formatDetection: { telephone: true },
};

export const viewport: Viewport = { themeColor: "#0B2E6B", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-ZA" className={`${sans.variable} ${display.variable}`}>
      <body className="font-sans">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-brand-blue focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
        <MotionProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <WhatsAppFloat />
        </MotionProvider>
        <JsonLd data={practiceJsonLd()} />
      </body>
    </html>
  );
}
