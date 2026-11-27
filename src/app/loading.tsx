import { LogoMark } from "@/components/Logo";

export default function Loading() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-5" role="status" aria-live="polite">
      <LogoMark className="h-16 w-16 animate-pulse" />
      <div className="h-1 w-40 overflow-hidden rounded-full bg-brand-light">
        <div className="h-full w-1/2 animate-[loading_1.1s_ease-in-out_infinite] rounded-full bg-brand-blue" />
      </div>
      <span className="sr-only">Loading…</span>
    </div>
  );
}
