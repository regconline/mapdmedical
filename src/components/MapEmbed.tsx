import { ExternalLink, Navigation } from "lucide-react";
import { directionsLink, mapEmbedSrc, mapsSearchLink, site } from "@/lib/site";

export function MapEmbed({ className = "h-[380px]" }: { className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-3xl border border-slate-100 bg-brand-grey shadow-card ${className}`}>
      <iframe title={`Map showing ${site.name} at ${site.address.full}`} src={mapEmbedSrc()} className="h-full w-full border-0"
        loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      <a href={directionsLink} target="_blank" rel="noopener noreferrer" className="btn-primary absolute bottom-4 left-4 !py-2.5 shadow-lg">
        <Navigation className="h-4 w-4" /> Get Directions
      </a>
      <a href={mapsSearchLink} target="_blank" rel="noopener noreferrer" className="btn absolute bottom-4 right-4 bg-white !px-4 !py-2.5 text-brand-navy shadow-lg hover:bg-brand-light">
        <ExternalLink className="h-4 w-4" /> <span className="hidden sm:inline">Open in Google Maps</span><span className="sm:hidden">Maps</span>
      </a>
    </div>
  );
}
