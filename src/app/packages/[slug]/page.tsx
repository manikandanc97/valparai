import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Bed,
  CalendarDays,
  Car,
  Check,
  ChevronRight,
  MapPin,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import JsonLd from "@/components/seo/json-ld";
import { getMergedPackages } from "@/lib/cloudinary";
import { brand } from "@/lib/site-content";
import {
  breadcrumbJsonLd,
  faqJsonLd,
  packagePath,
  packageSlugById,
  pageMetadata,
  SITE_URL,
  whatsappHrefForPackage,
} from "@/lib/seo";
import {
  budgetPricing,
  galleryImages,
  package2DayAthirapalliPricing,
  package1DayPricing,
  package4DayPricing,
  packageAddOns,
  packageDays,
  package3DayPricing,
  tourPackages,
  type TourPackage,
} from "@/lib/tour-data";

export const revalidate = 3600;

interface PageProps {
  params: Promise<{ slug: string }>;
}

const pricingMapById: Record<string, Record<number, number>> = {
  "package-2day-budget": budgetPricing,
  "package-3day": package3DayPricing,
  "package-2day-athirapalli": package2DayAthirapalliPricing,
  "package-1day": package1DayPricing,
  "package-4day": package4DayPricing,
};

/** Price shown on cards: per person for a group of 4 (or the fixed 1-day price). */
function displayPrice(pkg: TourPackage): number | null {
  const pricingMap = pricingMapById[pkg.id];
  if (pricingMap) return pricingMap[4] ?? null;
  return null; // Custom tours are quoted per trip — no invented anchor price.
}

const seoById: Record<string, { title: string; description: string }> = {
  "package-3day": {
    title: "3 Days Valparai & Athirapalli Tour Package – ₹4,000/Person",
    description:
      "3 days / 2 nights Valparai and Athirapalli tour package with private vehicle, stay and Pollachi pickup. ₹4,000 per person for a group of 4; price varies by group size.",
  },
  "package-2day-budget": {
    title: "2 Days Valparai Tour Package – ₹2,500/Person | Itinerary",
    description:
      "2 days / 1 night Valparai tour package covering Aliyar Dam, Monkey Falls, Thalanar Viewpoint, Koolangal River and Chinnakallar. ₹2,500 per person for a group of 4 with Pollachi pickup.",
  },
  "package-2day-athirapalli": {
    title: "2 Days Valparai & Athirapalli Tour Package – ₹3,000/Person",
    description:
      "2 days / 1 night Valparai and Athirapalli waterfall tour package with private vehicle, stay and Pollachi pickup. ₹3,000 per person for a group of 4; price varies by group size.",
  },
  "package-1day": {
    title: "1 Day Valparai Sightseeing Tour – From ₹600/Person",
    description:
      "One day Valparai sightseeing tour from Pollachi covering Aliyar Dam, Monkey Falls, Loam's View Point, tea estates, Koolangal River and Balaji Temple, from ₹600 per person (group of 13+).",
  },
  "package-4day": {
    title: "4 Days Parambikulam, Athirapalli & Valparai Tour – ₹5,500/Person",
    description:
      "4 days / 3 nights Parambikulam, Athirapalli and Valparai tour package with private vehicle, stay and Pollachi pickup. ₹5,500 per person for a group of 4; price varies by group size.",
  },
};

function findPackage(slug: string): TourPackage | undefined {
  const id = Object.entries(packageSlugById).find(
    ([, packageSlug]) => packageSlug === slug,
  )?.[0];
  return tourPackages.find((pkg) => pkg.id === id);
}

export function generateStaticParams() {
  return Object.values(packageSlugById).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const pkg = findPackage(slug);
  if (!pkg) return {};
  const seo = seoById[pkg.id];
  return pageMetadata({
    title: seo.title,
    description: seo.description,
    path: `/packages/${slug}`,
  });
}

export default async function PackageDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const pkg = findPackage(slug);
  if (!pkg) notFound();

  const merged = await getMergedPackages();
  const image =
    merged.find((item) => item.id === pkg.id)?.image ||
    galleryImages.find((item) => item.url.endsWith(".jpg"))?.url ||
    "";
  const price = displayPrice(pkg);
  const pricingMap = pricingMapById[pkg.id];
  const seo = seoById[pkg.id];
  const otherPackages = tourPackages.filter((item) => item.id !== pkg.id);

  const faqs = [
    {
      question: `What is included in the ${pkg.title}?`,
      answer: `${(pkg.inclusions ?? []).join(", ")}. ${(pkg.exclusions ?? []).join(", ")} are not included. We will confirm the exact inclusions for your dates on WhatsApp before booking.`,
    },
    {
      question: "How do I book this Valparai package?",
      answer:
        "Message us on WhatsApp with your travel dates and group size. We will confirm availability, the total price, pickup point and inclusions before you book.",
    },
    {
      question: "What are the advance and cancellation terms?",
      answer:
        "Message us on WhatsApp and we will confirm the advance amount, balance payment and cancellation or date-change terms in writing before booking.",
    },
  ];

  const tripJsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: pkg.title,
    description: seo.description,
    image,
    url: `${SITE_URL}/packages/${slug}`,
    provider: { "@id": `${SITE_URL}/#business` },
    itinerary: {
      "@type": "ItemList",
      itemListElement: pkg.itinerary.flatMap((day) =>
        day.places.map((place) => ({
          "@type": "TouristAttraction",
          name: place,
        })),
      ),
    },
    ...(price
      ? {
          offers: {
            "@type": "Offer",
            priceCurrency: "INR",
            price,
            url: `${SITE_URL}/packages/${slug}`,
          },
        }
      : {}),
  };

  return (
    <main className="min-h-screen bg-background">
      <JsonLd data={tripJsonLd} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Valparai Tour Packages", path: "/packages" },
          { name: pkg.title, path: `/packages/${slug}` },
        ])}
      />
      <JsonLd data={faqJsonLd(faqs)} />

      <section className="section-padding container-wide space-y-10">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1 text-sm font-medium text-muted-foreground"
        >
          <Link href="/" className="hover:text-primary">
            Home
          </Link>
          <ChevronRight className="h-4 w-4" />
          <Link href="/packages" className="hover:text-primary">
            Valparai Tour Packages
          </Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-foreground">{pkg.title}</span>
        </nav>

        <div className="grid items-start gap-10 lg:grid-cols-2">
          <div className="relative h-80 overflow-hidden rounded-3xl border border-border/60 shadow-sm sm:h-[28rem]">
            {image && (
              <Image
                src={image}
                alt={`${pkg.title} – Valparai tour package`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
            )}
          </div>

          <div className="space-y-6">
            <div className="space-y-3">
              <p className="inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                {pkg.duration}
                {pkg.badge ? ` · ${pkg.badge}` : ""}
              </p>
              <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                {pkg.title}
              </h1>
              <p className="text-base leading-7 text-muted-foreground">
                {pkg.subtitle}. {seo.description}
              </p>
            </div>

            <div className="rounded-3xl border border-border/60 bg-muted/30 p-6">
              {price ? (
                <p className="text-3xl font-black tracking-tight text-foreground">
                  ₹{price.toLocaleString("en-IN")}
                  <span className="text-sm font-semibold text-muted-foreground">
                    {" "}
                    /person{pricingMap ? " for a group of 4" : ""}
                  </span>
                </p>
              ) : (
                <p className="text-2xl font-black tracking-tight text-foreground">
                  Contact for pricing
                </p>
              )}
              {pricingMap && (
                <p className="mt-2 text-sm text-muted-foreground">
                  Per-person price changes with group size — see the price
                  table below.
                </p>
              )}
              <div className="mt-4 space-y-1.5 rounded-2xl bg-background/60 p-4 text-sm">
                <p className="font-bold text-foreground">Optional add-ons</p>
                <p className="text-muted-foreground">
                  🍽️ Food — ₹{packageAddOns.foodPerPersonPerDay}/person/day
                  (1 breakfast + 1 dinner, {packageDays(pkg.duration)} day
                  {packageDays(pkg.duration) === 1 ? "" : "s"})
                </p>
                <p className="text-muted-foreground">
                  🎟️ Entry tickets — ₹{packageAddOns.entryTicketsPerPerson}
                  /person (all tourist places included)
                </p>
                <p className="text-muted-foreground">
                  🚗 Coimbatore pickup &amp; drop — ₹
                  {packageAddOns.coimbatorePickupDrop.toLocaleString("en-IN")}{" "}
                  extra
                </p>
                <p className="text-xs text-muted-foreground">
                  Tick them in the booking form and the estimate updates
                  automatically.
                </p>
              </div>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg" className="h-12 rounded-xl px-6">
                  <a
                    href={whatsappHrefForPackage(pkg.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="mr-2 h-5 w-5" />
                    Book on WhatsApp
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-12 rounded-xl px-6"
                >
                  <a href={brand.phoneHref}>
                    <Phone className="mr-2 h-5 w-5" />
                    {brand.phone}
                  </a>
                </Button>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">
                Prefer the booking form?{" "}
                <Link
                  href={`/?package=${pkg.id}#booking`}
                  className="font-semibold text-primary hover:underline"
                >
                  Book this package
                </Link>{" "}
                — it will be pre-selected for you.
              </p>
            </div>

            <ul className="grid gap-3 text-sm font-medium text-muted-foreground sm:grid-cols-2">
              <li className="flex items-center gap-2">
                <CalendarDays className="h-4 w-4 text-primary" /> {pkg.duration}
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" /> Pollachi pickup &amp;
                drop on listed itineraries
              </li>
              <li className="flex items-center gap-2">
                <Car className="h-4 w-4 text-primary" /> Private vehicle
              </li>
              {(pkg.inclusions ?? []).some((item) =>
                /night stay/i.test(item),
              ) && (
                <li className="flex items-center gap-2">
                  <Bed className="h-4 w-4 text-primary" /> Stay included as
                  listed below
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="grid items-start gap-10 lg:grid-cols-2">
          <div className="space-y-6">
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Itinerary
            </h2>
            {pkg.itinerary.map((day) => (
              <div
                key={`${day.day}-${day.title}`}
                className="rounded-3xl border border-border/60 bg-background p-6 shadow-sm"
              >
                <h3 className="font-bold text-foreground">
                  {day.day}: {day.title}
                </h3>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-6 text-muted-foreground">
                  {day.places.map((place) => (
                    <li key={place}>{place}</li>
                  ))}
                </ul>
              </div>
            ))}
            <p className="text-sm leading-6 text-muted-foreground">
              Stop order and timings can change with weather, road and
              checkpost conditions. We will confirm the final route for your
              dates on WhatsApp before booking.
            </p>
          </div>

          <div className="space-y-6">
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Inclusions &amp; exclusions
            </h2>
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-3xl border border-border/60 bg-background p-6 shadow-sm">
                <h3 className="font-bold text-foreground">Included</h3>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-muted-foreground">
                  {(pkg.inclusions ?? []).map((item) => (
                    <li key={item} className="flex gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-3xl border border-border/60 bg-background p-6 shadow-sm">
                <h3 className="font-bold text-foreground">Not included</h3>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-muted-foreground">
                  {(pkg.exclusions ?? []).map((item) => (
                    <li key={item} className="flex gap-2">
                      <X className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {pricingMap && (
              <div className="rounded-3xl border border-border/60 bg-background p-6 shadow-sm">
                <h3 className="font-bold text-foreground">
                  Price per person by group size
                </h3>
                <div className="mt-4 grid grid-cols-3 gap-2 text-center text-sm sm:grid-cols-5">
                  {Object.entries(pricingMap)
                    .map(([count, value]) => [Number(count), value] as const)
                    .sort((a, b) => a[0] - b[0])
                    .map(([count, value]) => (
                      <div
                        key={count}
                        className="rounded-xl bg-muted/50 px-2 py-3"
                      >
                        <p className="font-bold text-foreground">
                          ₹{value.toLocaleString("en-IN")}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {count} people
                        </p>
                      </div>
                    ))}
                </div>
              </div>
            )}

            <div className="rounded-3xl border border-primary/20 bg-primary/5 p-6 text-sm leading-6 text-muted-foreground">
              Advance amount, cancellation and date-change terms, stay type,
              vehicle type, child pricing and any Coimbatore pickup option are
              confirmed on WhatsApp before booking — message us with your dates
              and group size and we will confirm everything in writing.
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-3xl space-y-4">
          <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            {pkg.title} FAQs
          </h2>
          <div className="divide-y divide-border/60 rounded-3xl border border-border/60 bg-background">
            {faqs.map((faq) => (
              <details key={faq.question} className="px-6 py-5">
                <summary className="cursor-pointer list-none font-semibold text-foreground marker:hidden">
                  {faq.question}
                </summary>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl font-bold tracking-tight text-foreground">
            More Valparai tour packages
          </h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {otherPackages.map((item) => (
              <li key={item.id}>
                <Link
                  href={packagePath(item.id)}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-border/60 bg-background px-5 py-4 font-semibold text-foreground transition-all hover:border-primary/40 hover:text-primary"
                >
                  <span>
                    {item.title}
                    <span className="block text-sm font-medium text-muted-foreground">
                      {item.duration}
                    </span>
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
