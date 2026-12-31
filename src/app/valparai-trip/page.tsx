import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { brand } from "@/lib/site-content";
import { faqJsonLd, pageMetadata } from "@/lib/seo";
import JsonLd from "@/components/seo/json-ld";

export const metadata = pageMetadata({
  title: "Valparai Trip: Itinerary, Cost, Places & How to Reach | Valparai Wanderer Tours",
  description:
    "Plan your Valparai trip: 1 to 4 day itineraries, trip cost from ₹600/person, best places to visit, how to reach via Pollachi or Coimbatore, and best time to visit.",
  path: "/valparai-trip",
});

const faqs = [
  { question: "How many days are enough for a Valparai trip?", answer: "One day covers the main viewpoints, Monkey Falls, Aliyar Dam and tea estates. Two days is the relaxed weekend plan. Choose 3 days to add Athirapalli Falls, and 4 days for Parambikulam, Athirapalli and Valparai together." },
  { question: "What is the cost of a Valparai trip?", answer: "Our packages start from ₹600 per person for a 1-day trip in larger groups. The 2-day package is ₹2,500 per person, 3-day ₹4,000 per person and 4-day Parambikulam package ₹5,500 per person for a group of 4, with stay and private vehicle included on multi-day trips." },
  { question: "How do I reach Valparai?", answer: "Valparai is reached by road via Pollachi and the 40 hairpin bends. Our packages include Pollachi pickup and drop, and Coimbatore pickup and drop is available for ₹3,000 extra per trip." },
  { question: "What is the best time for a Valparai trip?", answer: "October to February gives cool weather and green tea estates. June to September monsoon makes waterfalls powerful but brings mist and rain. March to May is pleasant for clear views." },
];

const plans = [
  { name: "1 Day Valparai Trip", price: "From ₹600/person", href: "/packages/1-day-valparai-sightseeing-tour", text: "Aliyar Dam, Monkey Falls, hairpin bends, viewpoints and tea estates in one day." },
  { name: "2 Days Valparai Trip", price: "₹2,500/person (group of 4)", href: "/packages/2-days-valparai-tour-package", text: "The perfect weekend: ghat road, Thalanar, Koolangal River, tea estates and stay." },
  { name: "3 Days Valparai + Athirapalli Trip", price: "₹4,000/person (group of 4)", href: "/packages/3-days-valparai-athirapalli-tour-package", text: "Valparai hills plus Athirapalli and Vazhachal waterfalls." },
  { name: "4 Days Parambikulam, Athirapalli & Valparai Trip", price: "₹5,500/person (group of 4)", href: "/packages/4-days-parambikulam-athirapalli-valparai-tour", text: "Tiger reserve, waterfalls and tea hills in one expedition." },
];

export default function ValparaiTripPage() {
  return (
    <main className="min-h-screen bg-background">
      <JsonLd data={faqJsonLd(faqs)} />
      <section className="section-padding container-wide space-y-10">
        <div className="max-w-3xl space-y-4">
          <p className="inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            Valparai trip guide · From ₹600/person
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Valparai Trip: Itinerary, Cost, Places &amp; How to Reach
          </h1>
          <p className="text-base leading-7 text-muted-foreground">
            A Valparai trip is a journey through 40 hairpin bends into misty
            tea gardens, waterfalls and viewpoints in the Anamalai hills.
            Whether you have 1 day or 4, here is how to plan it — route,
            places, cost and best time — from our local team in Valparai.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="h-12 rounded-xl px-6">
              <a href="https://wa.me/917904199605?text=Hi%2C%20I%20want%20to%20plan%20a%20Valparai%20trip.%20My%20travel%20dates%20are%20___%20and%20we%20are%20___%20people." target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 h-5 w-5" /> Plan my trip on WhatsApp
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-12 rounded-xl px-6">
              <a href={brand.phoneHref}><Phone className="mr-2 h-5 w-5" />{brand.phone}</a>
            </Button>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {plans.map((p) => (
            <Link key={p.href} href={p.href} className="rounded-3xl border border-border/60 bg-muted/30 p-6 transition hover:border-primary/40">
              <p className="font-bold text-foreground">{p.name}</p>
              <p className="mt-1 text-sm font-semibold text-primary">{p.price}</p>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{p.text}</p>
            </Link>
          ))}
        </div>

        <div className="max-w-3xl space-y-4 text-base leading-7 text-muted-foreground">
          <h2 className="text-2xl font-bold text-foreground">Best places on a Valparai trip</h2>
          <p>Aliyar Dam, Monkey Falls, Loam&apos;s View Point, Thalanar Viewpoint, Nallamudi Viewpoint, Koolangal River, Sholayar Dam, Chinnakallar Falls, Balaji Temple and the tea estates themselves. Read our full guide: <Link href="/blogs/best-tourist-places-in-valparai" className="font-semibold text-primary underline">Best Tourist Places in Valparai</Link>.</p>
          <h2 className="text-2xl font-bold text-foreground">How to reach Valparai</h2>
          <p>By road via Pollachi, climbing the famous 40 hairpin bends. Our packages include Pollachi pickup and drop; Coimbatore pickup and drop is ₹3,000 extra per trip — see <Link href="/valparai-tour-package-from-coimbatore" className="font-semibold text-primary underline">Valparai tour package from Coimbatore</Link>.</p>
          <h2 className="text-2xl font-bold text-foreground">Valparai trip cost</h2>
          <p>Packages from ₹600/person. Optional add-ons: food ₹400/person/day (1 breakfast + 1 dinner), entry tickets ₹350/person for all tourist places, Coimbatore pickup &amp; drop ₹3,000 extra. Rated 5.0 on Google by our travellers.</p>
        </div>

        <div className="max-w-3xl space-y-4">
          <h2 className="text-2xl font-bold text-foreground">Valparai trip FAQs</h2>
          {faqs.map((f) => (
            <div key={f.question} className="rounded-3xl border border-border/60 p-5">
              <p className="font-semibold text-foreground">{f.question}</p>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{f.answer}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
