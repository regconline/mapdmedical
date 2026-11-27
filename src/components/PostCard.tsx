import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { formatDate, readingTime, type Post } from "@/content/posts";
import { PostCover } from "./PostCover";

export function PostCard({ post }: { post: Post }) {
  return (
    <Link href={`/blog/${post.slug}`} className="card group flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
      <div className="overflow-hidden"><PostCover category={post.category} className="aspect-[16/9] transition-transform duration-500 group-hover:scale-105" /></div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-3 text-xs font-semibold">
          <span className="rounded-full bg-brand-light px-2.5 py-1 text-brand-blue">{post.category}</span>
          <span className="flex items-center gap-1 text-slate-500"><Clock className="h-3.5 w-3.5" />{readingTime(post)} min read</span>
        </div>
        <h3 className="mt-4 text-lg font-semibold leading-snug group-hover:text-brand-blue">{post.title}</h3>
        <p className="mt-2 flex-1 text-[15px] leading-relaxed text-slate-600">{post.excerpt}</p>
        <div className="mt-5 flex items-center justify-between text-sm">
          <time dateTime={post.date} className="text-slate-500">{formatDate(post.date)}</time>
          <span className="flex items-center gap-1 font-semibold text-brand-blue">Read <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
        </div>
      </div>
    </Link>
  );
}
