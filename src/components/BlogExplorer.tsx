"use client";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, X } from "lucide-react";
import type { Post } from "@/content/posts";
import { PostCard } from "./PostCard";

export function BlogExplorer({ posts, categories }: { posts: Post[]; categories: string[] }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    return posts.filter((p) => (cat === "All" || p.category === cat) && (!term || `${p.title} ${p.excerpt} ${p.category}`.toLowerCase().includes(term)));
  }, [posts, q, cat]);

  return (
    <div>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div role="tablist" aria-label="Categories" className="flex flex-wrap gap-2">
          {["All", ...categories].map((c) => (
            <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${cat === c ? "bg-brand-blue text-white" : "bg-white text-slate-600 ring-1 ring-slate-200 hover:text-brand-blue"}`}>{c}</button>
          ))}
        </div>
        <label className="relative block md:w-80">
          <span className="sr-only">Search articles</span>
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search articles…"
            className="w-full rounded-full border border-slate-200 bg-white py-3 pl-11 pr-10 text-[15px] outline-none focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/10" />
          {q && <button onClick={() => setQ("")} aria-label="Clear search" className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:text-brand-navy"><X className="h-4 w-4" /></button>}
        </label>
      </div>
      <p className="mt-6 text-sm text-slate-500" aria-live="polite">{results.length} article{results.length === 1 ? "" : "s"}</p>
      <motion.div layout className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {results.map((p) => (
            <motion.div key={p.slug} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.25 }}>
              <PostCard post={p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
      {results.length === 0 && <p className="py-16 text-center text-slate-500">No articles match your search.</p>}
    </div>
  );
}
