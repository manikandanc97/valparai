import type { Metadata } from "next";
import Link from "next/link";
import { brand } from "@/lib/site-content";

export const metadata: Metadata = {
  title: { absolute: "Page Not Found | Valparai Wanderer Tours" },
  description:
    "This page could not be found. Browse Valparai tour packages or message Valparai Wanderer Tours on WhatsApp.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="container-wide flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">
        404
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        This trail doesn&apos;t exist
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
        The page you are looking for may have moved. Browse our Valparai tour
        packages or message us on WhatsApp and we will point you the right
        way.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/packages"
          className="inline-flex h-11 items-center rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/90"
        >
          View tour packages
        </Link>
        <a
          href={brand.whatsappHref}
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-11 items-center rounded-xl bg-[#25d366] px-5 text-sm font-semibold text-white transition-all hover:brightness-95"
        >
          Chat on WhatsApp
        </a>
        <Link
          href="/"
          className="inline-flex h-11 items-center rounded-xl border border-border bg-background px-5 text-sm font-semibold text-foreground transition-all hover:bg-muted/50"
        >
          Go home
        </Link>
      </div>
    </main>
  );
}
