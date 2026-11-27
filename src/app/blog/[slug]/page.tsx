import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarCheck, Clock, Facebook, Info, Linkedin, Mail } from "lucide-react";
import { PostCover } from "@/components/PostCover";
import { PostCard } from "@/components/PostCard";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { JsonLd } from "@/components/JsonLd";
import { CopyLink } from "@/components/CopyLink";
import { formatDate, posts, readingTime } from "@/content/posts";
import { site } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};
  return pageMeta({ title: post.title, description: post.excerpt, path: `/blog/${post.slug}` });
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();
  const url = `${site.url}/blog/${post.slug}`;
  const enc = encodeURIComponent;
  const related = [...posts.filter((p) => p.slug !== post.slug && p.category === post.category), ...posts.filter((p) => p.slug !== post.slug && p.category !== post.category)].slice(0, 3);
  const share = [
    { label: "Share on WhatsApp", href: `https://wa.me/?text=${enc(`${post.title} ${url}`)}`, Icon: WhatsAppIcon },
    { label: "Share on Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${enc(url)}`, Icon: Facebook },
    { label: "Share on LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}`, Icon: Linkedin },
    { label: "Share by email", href: `mailto:?subject=${enc(post.title)}&body=${enc(url)}`, Icon: Mail },
  ];

  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Article", headline: post.title, description: post.excerpt, datePublished: post.date,
        author: { "@type": "Organization", name: site.name }, publisher: { "@type": "Organization", name: site.name, logo: { "@type": "ImageObject", url: `${site.url}/logo-mark.png` } },
        mainEntityOfPage: url,
      }} />
      <article>
        <header className="bg-brand-light">
          <div className="container max-w-3xl pb-10 pt-12 md:pt-16">
            <Link href="/blog" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue hover:underline"><ArrowLeft className="h-4 w-4" />All articles</Link>
            <span className="mt-6 block w-fit rounded-full bg-white px-3 py-1 text-xs font-semibold text-brand-blue ring-1 ring-brand-blue/15">{post.category}</span>
            <h1 className="mt-4 text-3xl font-semibold leading-tight md:text-[2.75rem]">{post.title}</h1>
            <p className="lead mt-4">{post.excerpt}</p>
            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-slate-500">
              <span>By {site.name}</span>
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span className="flex items-center gap-1"><Clock className="h-4 w-4" />{readingTime(post)} min read</span>
            </div>
          </div>
        </header>
        <div className="container max-w-3xl">
          <PostCover category={post.category} large className="-mt-2 aspect-[21/9] rounded-3xl" />
          <div className="prose-article mt-10">
            {post.body.map((b, i) =>
              "h" in b ? <h2 key={i}>{b.h}</h2> : "p" in b ? <p key={i}>{b.p}</p> : <ul key={i}>{b.ul.map((li) => <li key={li}>{li}</li>)}</ul>
            )}
          </div>
          <aside className="mt-10 flex gap-3 rounded-2xl border border-brand-blue/15 bg-brand-light p-5 text-sm text-slate-700">
            <Info className="h-5 w-5 shrink-0 text-brand-blue" />
            <p>This article provides general health information only and is not a substitute for professional medical advice. Please consult a doctor about your own health. In an emergency, call 10177 or 112.</p>
          </aside>
          <div className="mt-8 flex flex-col gap-4 border-y border-slate-100 py-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-semibold">Share this article</p>
            <div className="flex gap-2">
              {share.map(({ label, href, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-light text-brand-blue transition hover:bg-brand-blue hover:text-white"><Icon className="h-4 w-4" /></a>
              ))}
              <CopyLink url={url} />
            </div>
          </div>
          <div className="my-12 flex flex-col items-start gap-5 rounded-3xl bg-brand-blue p-8 text-white sm:flex-row sm:items-center sm:justify-between">
            <div><p className="text-xl font-semibold">Have a health concern?</p><p className="mt-1 text-white/80">Speak to Dr Narainsamy at MAPD Medical.</p></div>
            <Link href="/book-now" className="btn-accent shrink-0"><CalendarCheck className="h-4 w-4" />Book an Appointment</Link>
          </div>
        </div>
      </article>
      <section className="bg-brand-grey py-16">
        <div className="container">
          <h2 className="h2">Related articles</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{related.map((p) => <PostCard key={p.slug} post={p} />)}</div>
        </div>
      </section>
    </>
  );
}
