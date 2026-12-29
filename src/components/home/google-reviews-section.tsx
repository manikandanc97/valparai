import { ArrowRight, Star } from "lucide-react";

/**
 * Real Google reviews for Valparai Wanderer Tours, read from the verified
 * Google Business Profile on 28 Dec 2026 (5.0 stars, 18 reviews, updated 29 Dec 2026).
 * Update this list as new reviews come in; link goes to the live profile.
 */
const reviews = [
  {
    name: "MadhanRaj Dharanikumar",
    stars: 5,
    text: "We had an amazing 3-day trip with Valparai Wanderers! Family group of 7 adults and 2 kids, everything perfectly arranged from Pollachi pick-up to drop-off. Special thanks to driver Latheef — he acted like a local guide. Strongly recommend for a hassle-free, memorable Valparai trip!",
  },
  {
    name: "Sivadharini Guhan",
    stars: 5,
    text: "Thank you for arranging such a safe, comfortable, and wonderful trip with Valparai Wanderers. The time management was excellent, and driver Anna explained everything very clearly and patiently. We enjoyed trip a lot and had a memorable experience.",
  },
  {
    name: "Grace S",
    stars: 5,
    text: "We had a wonderful and unforgettable tour experience! Everything was perfectly organised, and our stay was very comfortable and pleasant. Thanks to our driver for his friendly, safe driving, and excellent cooperation throughout the journey. Highly recommended!",
  },
  {
    name: "Rogini J P",
    stars: 5,
    text: "Excellent and affordable package. Friendly driver. Pleasant stay arrangements. Wonderful trip",
  },
  {
    name: "Sam Sathish",
    stars: 5,
    text: "Best package and reasonable price and good service over all 💯",
  },
  {
    name: "Christina Jameela",
    stars: 5,
    text: "Overall good experience and good budget. Best and trustable page with good custom service ❤️❤️❤️",
  },
  {
    name: "Appadurai M",
    stars: 5,
    text: "It was an excellent arrangement made by Valparai Wanderers team. The hotel stay was good, food was tasty and hygienic. A special mention to the driver Dinesh, he was very patient and friendly. Overall it's a wonderful tour experience. Thank you team",
  },
  {
    name: "Saran Rajaram",
    stars: 5,
    text: "Nice arrangements everything good",
  },
  {
    name: "Namith Stalin",
    stars: 5,
    text: "Super experience",
  },
  {
    name: "Krishna jesy",
    stars: 5,
    text: "We had an awesome experience. The cab drivers are really very friendly. Overall had good experience with Valparai Wanderer. Food, sightseeing, cab facilities everything very good.",
  },
  {
    name: "VINITHSMARTZ",
    stars: 5,
    text: "Worth package. Nice response, good driver, good rooms. Thank you Valparai Wanderer ❤️✨",
  },
  {
    name: "Manikandan Manikandan",
    stars: 5,
    text: "Super",
  },
];

export default function GoogleReviewsSection() {
  return (
    <section className="section-padding container-wide" aria-label="Google reviews">
      <div className="mx-auto max-w-3xl space-y-3 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#b8912a]">
          Google Reviews
        </p>
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Rated 5.0 on Google by our travellers
        </h2>
        <p className="flex items-center justify-center gap-1" aria-label="5.0 out of 5 stars">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="h-5 w-5 fill-[#D4AF37] text-[#D4AF37]" />
          ))}
          <span className="ml-2 text-sm text-muted-foreground">
            5.0 · 18 Google reviews
          </span>
        </p>
      </div>

      <div className="mt-10 grid auto-rows-fr gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {reviews.map((review) => (
          <figure
            key={review.name}
            className="flex h-full flex-col gap-3 rounded-3xl border border-border/60 bg-card p-6 shadow-sm"
          >
            <div className="flex gap-0.5" aria-label={`${review.stars} out of 5 stars`}>
              {Array.from({ length: review.stars }).map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-[#D4AF37] text-[#D4AF37]" />
              ))}
            </div>
            <blockquote className="flex-1 text-base leading-relaxed text-foreground/90 sm:text-lg">
              “{review.text}”
            </blockquote>
            <figcaption className="text-sm font-bold">
              {review.name}
              <span className="block text-xs font-normal text-muted-foreground">
                Google review
              </span>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <a
          href="https://g.page/r/CWAawmDDLS9sECE/review"
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#1A3021] px-6 text-sm font-bold text-white transition-all hover:brightness-125"
        >
          <Star className="h-5 w-5 fill-[#D4AF37] text-[#D4AF37]" />
          Review us on Google
          <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}
