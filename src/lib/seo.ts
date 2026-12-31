import type { Metadata } from "next";
import { brand } from "@/lib/site-content";

export const SITE_URL = "https://valparaiwanderertours.com";
export const SITE_NAME = "Valparai Wanderer Tours";

// Existing hero photo, served as a 1200x630 social-share crop via Cloudinary.
export const DEFAULT_OG_IMAGE =
  "https://res.cloudinary.com/dvtpfyaf6/image/upload/f_auto,q_auto,w_1200,h_630,c_fill/v1777545429/IMG_0722.JPG_odxq8j.jpg";

interface PageMetadataOptions {
  title: string;
  description: string;
  /** Canonical path, e.g. "/packages" (use "/" for the homepage). */
  path: string;
  image?: string;
  type?: "website" | "article";
}

/**
 * Builds unique title/description/canonical/Open Graph/Twitter metadata for a
 * page. Titles are absolute so the root layout template never duplicates the
 * brand name.
 */
export function pageMetadata({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  type = "website",
}: PageMetadataOptions): Metadata {
  const url = path === "/" ? SITE_URL : `${SITE_URL}${path}`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: "en_IN",
      type,
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

const sameAs = brand.socials.map((social) => social.href.split("?")[0]);

export const travelAgencyJsonLd = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  "@id": `${SITE_URL}/#business`,
  name: SITE_NAME,
  alternateName: brand.name,
  url: `${SITE_URL}/`,
  logo: brand.logo,
  image: DEFAULT_OG_IMAGE,
  telephone: brand.phone,
  email: brand.email,
  priceRange: "₹1,500–₹7,000",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Pollachi",
    addressRegion: "Tamil Nadu",
    addressCountry: "IN",
  },
  areaServed: ["Valparai", "Pollachi", "Coimbatore", "Athirapalli"],
  openingHours: "Mo-Su 06:00-22:00",
  sameAs,
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  publisher: { "@id": `${SITE_URL}/#business` },
};

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.path === "/" ? SITE_URL : `${SITE_URL}${item.path}`,
    })),
  };
}

export function faqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

/** Keyword-rich URL slug for each package id in tour-data. */
export const packageSlugById: Record<string, string> = {
  "package-3day": "3-days-valparai-athirapalli-tour-package",
  "package-2day-budget": "2-days-valparai-tour-package",
  "package-2day-athirapalli": "2-days-valparai-athirapalli-tour-package",
  "package-1day": "1-day-valparai-sightseeing-tour",
  "package-4day": "4-days-parambikulam-athirapalli-valparai-tour",
};

export function packagePath(packageId: string): string {
  const slug = packageSlugById[packageId];
  return slug ? `/packages/${slug}` : "/packages";
}

export function whatsappHrefForPackage(packageTitle: string): string {
  const text = `Hi, I want the ${packageTitle}. My travel dates are ___ and we are ___ people. Please confirm the total price, pickup point and inclusions.`;
  return `https://wa.me/917904199605?text=${encodeURIComponent(text)}`;
}
