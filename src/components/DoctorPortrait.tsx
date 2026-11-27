import Image from "next/image";
import { doctorPhoto, site } from "@/lib/site";
import { LogoMark } from "./Logo";

export function DoctorPortrait({ priority = false, className = "" }: { priority?: boolean; className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-[28px] bg-gradient-to-br from-brand-light to-white ${className}`}>
      {doctorPhoto ? (
        <Image src={doctorPhoto} alt={`${site.doctor}, General Practitioner at MAPD Medical, Glenwood, Durban`} fill priority={priority}
          sizes="(min-width: 1024px) 480px, 90vw" className="object-cover object-top" />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
          <svg className="absolute inset-0 h-full w-full opacity-[0.07]" aria-hidden="true">
            <defs><pattern id="crosses" width="36" height="36" patternUnits="userSpaceOnUse"><path d="M15 9h6v6h6v6h-6v6h-6v-6H9v-6h6z" fill="#1565D8" /></pattern></defs>
            <rect width="100%" height="100%" fill="url(#crosses)" />
          </svg>
          <LogoMark className="relative h-28 w-28 drop-shadow-md" />
          <p className="relative mt-6 font-display text-2xl font-semibold text-brand-navy">{site.doctor}</p>
          <p className="relative mt-1 text-sm font-medium text-brand-blue">General Practitioner</p>
          <p className="relative mt-3 rounded-full bg-white/80 px-3 py-1 text-xs text-slate-500 ring-1 ring-slate-200">Photograph coming soon</p>
        </div>
      )}
    </div>
  );
}
