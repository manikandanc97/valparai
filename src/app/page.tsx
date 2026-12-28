import Hero from "@/components/Hero";
import { getMergedGalleryMedia, getHeroImages, getMergedPackages } from "@/lib/cloudinary";
import dynamic from "next/dynamic";
import { Suspense } from "react";
import ScrollHandler from "@/components/shared/scroll-handler";
import SeoFaqSection from "@/components/home/seo-faq-section";
import SocialProofSection from "@/components/home/social-proof-section";
import GoogleReviewsSection from "@/components/home/google-reviews-section";
import { pageMetadata } from "@/lib/seo";
import FeaturesSection from "@/components/shared/features-section";
const Stats = dynamic(() => import("@/components/Stats"), {
  ssr: true, // Keep SSR for SEO/initial paint but defer execution
});
const ExperienceSection = dynamic(() => import("@/components/home/experience-section"));
const GalleryPreview = dynamic(() => import("@/components/home/gallery-preview"));
const HomeContactSection = dynamic(() => import("@/components/home/contact-section"));
const CTASection = dynamic(() => import("@/components/home/cta-section"));

const PackagesSectionClient = dynamic(
  () => import("@/components/home/packages-section-client"),
  {
    loading: () => (
      <section id="packages" className="section-padding container-wide" />
    ),
  },
);

export const metadata = pageMetadata({
  title: "Valparai Tour Packages from ₹1,500 | Valparai Wanderer Tours",
  description:
    "Book 1, 2 and 3 day Valparai tour packages with local guides, private vehicle and Pollachi pickup. Athirapalli trips and custom tours available. Call/WhatsApp +91 79041 99605.",
  path: "/",
});

export const revalidate = 3600; // Re-fetch Cloudinary data every 1 hour

export default async function Home() {
  const [galleryMedia, heroImages, packages] = await Promise.all([
    getMergedGalleryMedia(),
    getHeroImages(),
    getMergedPackages(),
  ]);

  return (
    <main className="min-h-screen">
      <Suspense fallback={null}>
        <ScrollHandler />
      </Suspense>
      <Hero images={heroImages} />
      <Stats />
      <GoogleReviewsSection />
      <PackagesSectionClient packages={packages} />
      <ExperienceSection />
      <section id="why-us" className="relative section-padding container-wide">
        <FeaturesSection />
      </section>
      <GalleryPreview media={galleryMedia} />
      <SocialProofSection />
      <SeoFaqSection />
      <HomeContactSection />
      <CTASection />
    </main>
  );
}
