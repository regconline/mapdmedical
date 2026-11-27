"use client";
import { useState } from "react";
import { Check, Link2 } from "lucide-react";
export function CopyLink({ url }: { url: string }) {
  const [done, setDone] = useState(false);
  return (
    <button type="button" aria-label="Copy link" onClick={async () => { try { await navigator.clipboard.writeText(url); setDone(true); setTimeout(() => setDone(false), 2000); } catch {} }}
      className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-light text-brand-blue transition hover:bg-brand-blue hover:text-white">
      {done ? <Check className="h-4 w-4" /> : <Link2 className="h-4 w-4" />}
    </button>
  );
}
