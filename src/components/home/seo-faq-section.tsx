import Link from "next/link";
import JsonLd from "@/components/seo/json-ld";
import { faqJsonLd } from "@/lib/seo";

export const homeFaqs = [
  {
    question: "What is the price of a 2 day Valparai tour package?",
    answer:
      "The 2 Days Valparai Scenic Escape is ₹2,500 per person for a group of 4, and the 2 Days Valparai & Athirapalli Waterfall Escape is ₹3,000 per person for a group of 4. Per-person prices change with group size, so message us on WhatsApp with your dates and group size and we will confirm the total price before booking.",
  },
  {
    question: "Is Athirapalli covered in the 2 day package?",
    answer:
      "Yes, in the 2 Days Valparai & Athirapalli Waterfall Escape, which covers Sholayar Dam, Charpa Falls, Vazhachal Falls and Athirapalli Falls on day 2. The 2 Days Valparai Scenic Escape stays around Valparai's viewpoints, rivers and waterfalls.",
  },
  {
    question: "Where does the trip start — Pollachi or Coimbatore?",
    answer:
      "Our listed package itineraries include pick-up and drop at Pollachi. Message us on WhatsApp with your starting point and we will confirm the exact pickup point, timing and any change in price before booking.",
  },
  {
    question: "What is included in the package price?",
    answer:
      "Listed packages include sightseeing with a private vehicle and Pollachi pick-up and drop, and the 2 and 3 day packages include the night stay shown on each package page. Food, entry tickets and forest checkpost charges are not included. We will confirm the exact inclusions for your dates on WhatsApp before booking.",
  },
  {
    question: "How much advance is needed to confirm, and what is the cancellation policy?",
    answer:
      "Message us on WhatsApp with your dates and group size and we will confirm the advance amount, balance payment and cancellation or date-change terms in writing before you book.",
  },
  {
    question: "Can the itinerary be customised for kids or senior citizens?",
    answer:
      "Yes, tell us who is travelling and what pace suits your family. We will confirm a suitable route, stops and timing on WhatsApp before booking, or plan a custom private tour around your needs.",
  },
  {
    question: "What is the best time to visit Valparai?",
    answer:
      "Valparai is green and misty through the year. Waterfalls are strongest after rain, while drier months usually give clearer viewpoint visibility. Weather in the hills changes quickly, so ask us on WhatsApp about current conditions for your travel dates.",
  },
];

export default function SeoFaqSection() {
  return (
    <section className="section-padding container-wide">
      <JsonLd data={faqJsonLd(homeFaqs)} />
      <div className="mx-auto max-w-3xl space-y-10">
        <div className="space-y-4">
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Valparai tour packages for families, couples and groups
          </h2>
          <p className="text-base leading-7 text-muted-foreground">
            Valparai Wanderer Tours plans 1 day, 2 day and 3 day Valparai tour
            packages with local guides who know the tea estates, viewpoints,
            waterfalls and forest roads of the Anamalai hills. Travel the 40
            hairpin bends from Pollachi, stop at Aliyar Dam and Monkey Falls,
            and explore Thalanar Viewpoint, Nallamudi Viewpoint, Koolangal
            River, Sholayar Dam and Chinnakallar Falls without rushing. Choose
            a Valparai-only trip such as our{" "}
            <Link
              href="/packages/2-days-valparai-tour-package"
              className="font-semibold text-primary hover:underline"
            >
              2 days Valparai tour package
            </Link>{" "}
            or combine Valparai with Athirapalli Falls on the{" "}
            <Link
              href="/packages/3-days-valparai-athirapalli-tour-package"
              className="font-semibold text-primary hover:underline"
            >
              3 days Valparai &amp; Athirapalli package
            </Link>
            . Tell us your dates and group size on WhatsApp and we will confirm
            the route, inclusions and total price before you book.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Valparai tour package FAQs
          </h2>
          <div className="divide-y divide-border/60 rounded-3xl border border-border/60 bg-background">
            {homeFaqs.map((faq) => (
              <details key={faq.question} className="group px-6 py-5">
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
      </div>
    </section>
  );
}
