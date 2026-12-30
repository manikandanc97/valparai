import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { brand } from "@/lib/site-content";
import { faqJsonLd, pageMetadata } from "@/lib/seo";
import JsonLd from "@/components/seo/json-ld";

export const metadata = pageMetadata({
  title: "Valparai Tour Package from Coimbatore – Pickup & Drop | Valparai Wanderer Tours",
  description:
    "Valparai tour packages from Coimbatore with pickup and drop for ₹3,000 extra. 1 to 4 day packages from ₹600/person, private vehicle, stay and local guide. Book on WhatsApp.",
  path: "/valparai-tour-package-from-coimbatore",
});

const faqs = [
  {
    question: "Do you offer Coimbatore pickup and drop for Valparai packages?",
    answer:
      "Yes. Coimbatore pickup and drop is available as an add-on for ₹3,000 extra per trip on our Valparai tour packages. Standard packages include Pollachi pickup and drop.",
  },
  {
    question: "What is the Valparai package price from Coimbatore?",
    answer:
      "Packages start from ₹600 per person for the 1-day trip in larger groups. The 2-day package is ₹2,500 per person and the 3-day Valparai and Athirapalli package is ₹4,000 per person for a group of 4, plus ₹3,000 extra for Coimbatore pickup and drop.",
  },
  {
    question: "Which places are covered on the way from Coimbatore to Valparai?",
    answer:
      "The route goes via Pollachi and the 40 hairpin bends, covering Aliyar Dam, Monkey Falls, Loam's View Point, Thalanar Viewpoint and Valparai's tea estates, with more places depending on your package.",
  },
];

const packages = [
  { name: "1 Day Valparai Explorer", price: "₹1,250/person (group of 4)", href: "/packages/1-day-valparai-sightseeing-tour" },
  { name: "2 Days Valparai Scenic Escape", price: "₹2,500/person (group of 4)", href: "/packages/2-days-valparai-tour-package" },
  { name: "3 Days Valparai & Athirapalli", price: "₹4,000/person (group of 4)", href: "/packages/3-days-valparai-athirapalli-tour-package" },
  { name: "4 Days Parambikulam, Athirapalli & Valparai", price: "₹5,500/person (group of 4)", href: "/packages/4-days-parambikulam-athirapalli-valparai-tour" },
];

export default function CoimbatorePage() {
  return (
    <main className="min-h-screen bg-background">
      <JsonLd data={faqJsonLd(faqs)} />
      <section className="section-padding container-wide space-y-10">
        <div className="max-w-3xl space-y-4">
          <p className="inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            Coimbatore pickup &amp; drop · ₹3,000 extra
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Valparai Tour Package from Coimbatore
          </h1>
          <p className="text-base leading-7 text-muted-foreground">
            Start your Valparai trip right from Coimbatore. We pick you up,
            drive via Pollachi and the famous 40 hairpin bends through Aliyar
            Dam, Monkey Falls and misty viewpoints, and drop you back in
            Coimbatore after your trip. Coimbatore pickup and drop is just
            ₹3,000 extra per trip on any package.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="h-12 rounded-xl px-6">
              <a
                href="https://wa.me/917904199605?text=Hi%2C%20I%20want%20a%20Valparai%20tour%20package%20from%20Coimbatore.%20My%20travel%20dates%20are%20___%20and%20we%20are%20___%20people."
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                Book on WhatsApp
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-12 rounded-xl px-6">
              <a href={brand.phoneHref}>
                <Phone className="mr-2 h-5 w-5" />
                {brand.phone}
              </a>
            </Button>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {packages.map((pkg) => (
            <Link
              key={pkg.href}
              href={pkg.href}
              className="rounded-3xl border border-border/60 bg-muted/30 p-6 transition hover:border-primary/40"
            >
              <p className="font-bold text-foreground">{pkg.name}</p>
              <p className="mt-1 text-sm text-muted-foreground">
                {pkg.price} · + ₹3,000 Coimbatore pickup &amp; drop
              </p>
              <p className="mt-3 text-sm font-semibold text-primary">
                View package details →
              </p>
            </Link>
          ))}
        </div>

        <div className="max-w-3xl space-y-3 text-base leading-7 text-muted-foreground">
          <h2 className="text-2xl font-bold text-foreground">
            Optional add-ons
          </h2>
          <p>
            🍽️ Food — ₹400/person/day (1 breakfast + 1 dinner). 🎟️ Entry
            tickets — ₹350/person for all tourist places. Tick them in the
            booking form and your estimate updates automatically.
          </p>
          <p>
            Rated 5.0 on Google by our travellers. Message us on WhatsApp with
            your dates, group size and Coimbatore pickup point, and we will
            confirm the total price, vehicle and route before you book.
          </p>
        </div>

        <div className="max-w-3xl space-y-4">
          <h2 className="text-2xl font-bold text-foreground">FAQs</h2>
          {faqs.map((faq) => (
            <div key={faq.question} className="rounded-3xl border border-border/60 p-5">
              <p className="font-semibold text-foreground">{faq.question}</p>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
