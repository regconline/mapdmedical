import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { site } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Terms and Conditions", description: "Terms and conditions for using the MAPD Medical website.", path: "/terms" });

export default function TermsPage() {
  return (
    <>
      <PageHero crumb="Terms & Conditions" eyebrow="Legal" title="Terms and Conditions" intro="Please read these terms before using this website." />
      <section className="container max-w-3xl pb-24">
        <article className="legal">
          <p><em>Last updated: November 2026</em></p>
          <h2>1. About this website</h2>
          <p>This website provides general information about {site.name}, {site.address.full}. By using it, you agree to these terms.</p>
          <h2>2. Not medical advice</h2>
          <p>Content on this website, including blog articles, is for general information and education only. It is not a substitute for a consultation, diagnosis or treatment by a qualified healthcare professional. Do not ignore or delay seeking medical advice because of something you read here. Individual results and outcomes vary and no outcome is guaranteed.</p>
          <h2>3. Emergencies</h2>
          <p>This website, the contact form and WhatsApp are not monitored for emergencies. In a medical emergency, call 10177 (ambulance) or 112 from a cellphone, or go to your nearest emergency unit.</p>
          <h2>4. Appointments</h2>
          <p>Online appointments are made through the practice’s Navitas patient portal and are subject to the practice’s availability and confirmation. The booking demonstration on this website is for illustration only and does not create an appointment.</p>
          <h2>5. Fees and medical aid</h2>
          <p>The standard consultation fee for cash patients is R350. Procedures, medication, vaccines and IV therapy are charged separately. A variety of medical aids are accepted; cover depends on your scheme and plan; please confirm with the practice and your medical aid before your visit. Patients remain responsible for amounts not covered.</p>
          <h2>6. Accuracy and availability</h2>
          <p>We aim to keep information accurate and up to date, but opening hours and services may change. Please call the practice to confirm before travelling. We do not guarantee that the website will be uninterrupted or error-free.</p>
          <h2>7. Third-party links</h2>
          <p>This website links to third-party services such as Google Maps, WhatsApp and the Navitas portal. We are not responsible for their content or practices.</p>
          <h2>8. Intellectual property</h2>
          <p>The practice name, logo and website content may not be reproduced without permission.</p>
          <h2>9. Privacy</h2>
          <p>Our <Link href="/privacy-policy" className="text-brand-blue underline">Privacy Policy</Link> explains how we handle personal information.</p>
          <h2>10. Governing law</h2>
          <p>These terms are governed by the laws of the Republic of South Africa.</p>
        </article>
      </section>
    </>
  );
}
