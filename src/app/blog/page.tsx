import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { PostCover } from "@/components/PostCover";
import { BlogExplorer } from "@/components/BlogExplorer";
import { categories, formatDate, readingTime, sortedPosts } from "@/content/posts";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Health Blog — Patient Education",
  description: "Health information and patient education from MAPD Medical, Glenwood, Durban: general health, men's and women's health, mental health, prevention, family health and healthy living.",
  path: "/blog",
});

export default function BlogPage() {
  const all = sortedPosts();
  const featured = all.find((p) => p.featured) ?? all[0];
  const rest = all.filter((p) => p.slug !== featured.slug);
  return (
    <>
      <PageHero crumb="Blog" eyebrow="Health & Wellness" title="Health information for you and your family" intro="Practical, general health education. Articles are for information only and do not replace a consultation." />
      <section className="container pb-16">
        <Reveal>
          <Link href={`/blog/${featured.slug}`} className="card group grid overflow-hidden transition-shadow hover:shadow-lift lg:grid-cols-2">
            <div className="overflow-hidden"><PostCover category={featured.category} large className="aspect-[16/10] h-full transition-transform duration-700 group-hover:scale-105" /></div>
            <div className="flex flex-col justify-center p-8 md:p-12">
              <div className="flex items-center gap-3 text-xs font-semibold">
                <span className="rounded-full bg-brand-cyan/20 px-3 py-1 text-brand-navy">Featured</span>
                <span className="rounded-full bg-brand-light px-3 py-1 text-brand-blue">{featured.category}</span>
              </div>
              <h2 className="mt-5 text-2xl font-semibold leading-tight group-hover:text-brand-blue md:text-3xl">{featured.title}</h2>
              <p className="mt-3 text-lg leading-relaxed text-slate-600">{featured.excerpt}</p>
              <div className="mt-6 flex items-center gap-4 text-sm text-slate-500">
                <time dateTime={featured.date}>{formatDate(featured.date)}</time>
                <span className="flex items-center gap-1"><Clock className="h-4 w-4" />{readingTime(featured)} min read</span>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 font-semibold text-brand-blue">Read article <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
            </div>
          </Link>
        </Reveal>
      </section>
      <section className="bg-brand-grey py-16 md:py-20">
        <div className="container">
          <h2 className="h2 mb-8">Latest articles</h2>
          <BlogExplorer posts={rest} categories={categories} />
        </div>
      </section>
    </>
  );
}
