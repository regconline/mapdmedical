import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { site, telLink } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Privacy Policy (POPIA)", description: "How MAPD Medical collects, uses and protects personal information in line with the Protection of Personal Information Act (POPIA).", path: "/privacy-policy" });

export default function PrivacyPage() {
  return (
    <>
      <PageHero crumb="Privacy Policy" eyebrow="Legal" title="Privacy Policy" intro="How we handle personal information submitted through this website, in line with the Protection of Personal Information Act 4 of 2013 (POPIA)." />
      <section className="container max-w-3xl pb-24">
        <article className="legal">
          <p><em>Last updated: November 2026</em></p>
          <h2>1. Who we are</h2>
          <p>This website is operated by {site.name} (led by {site.doctor}), {site.address.full} (“the practice”, “we”, “us”). The practice is the responsible party for personal information collected through this website.</p>
          <h2>2. Information we collect</h2>
          <ul>
            <li><strong>Contact form:</strong> your name, phone number, email address, enquiry subject and message.</li>
            <li><strong>WhatsApp and phone:</strong> if you contact us this way, the information you choose to share is processed through those services.</li>
            <li><strong>Technical information:</strong> basic, non-identifying technical data (such as browser type) may be processed by our hosting provider to keep the website secure and working.</li>
          </ul>
          <p>Please do <strong>not</strong> send medical information (symptoms, diagnoses, results or medication) through the website contact form. Health information is special personal information under POPIA and should be discussed with the doctor directly.</p>
          <h2>3. Why we use your information</h2>
          <ul>
            <li>To respond to your enquiry and communicate with you about it.</li>
            <li>To help you book or manage an appointment, if you ask us to.</li>
            <li>To keep the website secure and prevent misuse.</li>
          </ul>
          <p>We process this information on the basis of your consent and our legitimate interest in responding to enquiries. We do not sell your personal information or use it for unrelated marketing.</p>
          <h2>4. Online booking (Navitas)</h2>
          <p>Online appointments are made through the practice’s Navitas patient portal, which is operated by a third party on its own website. Information you enter there is governed by that provider’s terms and privacy notice and the practice’s patient records policies. The booking demonstration on this website is a preview only — it does not collect, store or send any information.</p>
          <h2>5. Service providers</h2>
          <p>We use trusted operators to run this website, such as our website hosting provider, an email delivery service for contact-form messages, Google Maps for the embedded map and WhatsApp for messaging. These providers process information on our behalf or under their own terms, and some may store information outside South Africa with appropriate safeguards.</p>
          <h2>6. Security and retention</h2>
          <p>Information is transmitted over an encrypted (HTTPS) connection. Website enquiries are not stored in a website database; they are delivered by email to the practice and kept only as long as needed to deal with your enquiry or as required by law.</p>
          <h2>7. Your rights</h2>
          <p>Under POPIA you may ask to access, correct or delete your personal information, object to its processing or withdraw your consent. Contact the practice on <a href={telLink} className="text-brand-blue underline">{site.phone.display}</a> or <a href={`mailto:${site.email}`} className="text-brand-blue underline">{site.email}</a> to make a request. You may also lodge a complaint with the Information Regulator (South Africa) at <a href="https://inforegulator.org.za" className="text-brand-blue underline" target="_blank" rel="noopener noreferrer">inforegulator.org.za</a>.</p>
          <h2>8. Cookies</h2>
          <p>This website does not use advertising or tracking cookies. Embedded third-party services, such as Google Maps, may set their own cookies under their own policies.</p>
          <h2>9. Changes</h2>
          <p>We may update this policy from time to time. The latest version will always be available on this page. See also our <Link href="/terms" className="text-brand-blue underline">Terms and Conditions</Link>.</p>
        </article>
      </section>
    </>
  );
}
