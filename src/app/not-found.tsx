import Link from "next/link";
import { LogoMark } from "@/components/Logo";

export default function NotFound() {
  return (
    <section className="container flex min-h-[64vh] flex-col items-center justify-center py-24 text-center">
      <LogoMark className="h-20 w-20" />
      <p className="mt-6 font-display text-7xl font-extrabold text-brand-blue">404</p>
      <h1 className="mt-3 text-3xl font-bold">Page not found</h1>
      <p className="mt-3 max-w-md text-slate-600">The page you are looking for doesn&apos;t exist or has moved. Let&apos;s get you back on track.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-primary">Go home</Link>
        <Link href="/services" className="btn-outline">Our services</Link>
        <Link href="/contact" className="btn-outline">Contact us</Link>
      </div>
    </section>
  );
}
