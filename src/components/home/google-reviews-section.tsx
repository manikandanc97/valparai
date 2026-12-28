import { ArrowRight, Star } from "lucide-react";

/**
 * Real Google reviews for Valparai Wanderer Tours, read from the verified
 * Google Business Profile on 28 Dec 2026 (4.9 stars, 14 reviews).
 * Update this list as new reviews come in; link goes to the live profile.
 */
const featured = {
  name: "MadhanRaj Dharanikumar",
  stars: 5,
  text: "We had an amazing 3-day trip with Valparai Wanderers! We were a family group of 7 adults and 2 kids, and everything was perfectly arranged from Pollachi pick-up to drop-off. A special thanks to our driver, Latheef, for his great support — he acted like a local guide, suggested the best places and helped throughout. Strongly recommend the team for a hassle-free, memorable Valparai trip!",
};

const reviews = [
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
];

export default function GoogleReviewsSection() {
  return (
    <section className="section-padding container-wide" aria-label="Google reviews">
      <div className="mx-auto max-w-3xl space-y-3 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#b8912a]">
          Google Reviews
        </p>
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Rated 4.9 on Google by our travellers
        </h2>
        <p className="flex items-center justify-center gap-1" aria-label="4.9 out of 5 stars">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="h-5 w-5 fill-[#D4AF37] text-[#D4AF37]" />
          ))}
          <span className="ml-2 text-sm text-muted-foreground">
            4.9 · 14 Google reviews
          </span>
        </p>
      </div>

      <figure className="mx-auto mt-10 max-w-3xl rounded-3xl border border-[#D4AF37]/50 bg-gradient-to-br from-[#1A3021] to-[#0f1f15] p-8 text-center text-white shadow-sm sm:p-10">
        <div className="flex justify-center gap-1" aria-label="5 out of 5 stars">
          {Array.from({ length: featured.stars }).map((_, i) => (
            <Star key={i} className="h-6 w-6 fill-[#D4AF37] text-[#D4AF37]" />
          ))}
        </div>
        <blockquote className="mt-4 text-xl leading-relaxed sm:text-2xl">
          “{featured.text}”
        </blockquote>
        <figcaption className="mt-5 text-base font-bold">
          {featured.name}
          <span className="block text-sm font-normal text-white/70">Google review · 3-day family trip</span>
        </figcaption>
      </figure>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {reviews.map((review) => (
          <figure
            key={review.name}
            className="flex flex-col gap-3 rounded-3xl border border-border/60 bg-card p-6 shadow-sm"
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
