import { ArrowRight } from "lucide-react";
import { brand } from "@/lib/site-content";

/**
 * Social proof from the real Instagram account (232K+ followers, checked
 * Dec 2026). No testimonials are shown until real, attributable reviews
 * are available — drop them in below this block when they exist.
 */
export default function SocialProofSection() {
  const instagram = brand.socials.find((s) => s.name === "Instagram");

  return (
    <section className="section-padding container-wide">
      <div className="relative overflow-hidden rounded-3xl border border-border/60 bg-gradient-to-br from-[#1A3021] to-[#0f1f15] px-6 py-10 text-white sm:px-10">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_20%,rgba(212,175,55,0.22),transparent_32%)]" />
        <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="space-y-3">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#D4AF37]">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></svg>
              @valparai_wanderer1
            </p>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              232K+ travellers follow our Valparai trips on Instagram
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
              See real guest trips, misty hairpin drives and waterfall reels
              from the routes we run every week — then message us to plan
              yours.
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row md:flex-col lg:flex-row">
            <a
              href={instagram?.href ?? "https://www.instagram.com/valparai_wanderer1"}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#D4AF37] px-6 text-sm font-bold text-[#1A3021] transition-all hover:brightness-105"
            >
              See guest trips &amp; reels
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="https://g.page/r/CWAawmDDLS9sECE/review"
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 text-sm font-bold text-white transition-all hover:bg-white/20"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="#D4AF37" stroke="#D4AF37" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
              Review us on Google
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
