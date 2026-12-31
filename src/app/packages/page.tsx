import SectionHeading from "@/components/shared/section-heading";
import dynamic from "next/dynamic";
import { getMergedPackages } from "@/lib/cloudinary";
import { pageMetadata } from "@/lib/seo";

const PackagesTabsClient = dynamic(
  () => import("@/components/packages/packages-tabs-client"),
  { loading: () => <div className="h-96" /> }
);

export const metadata = pageMetadata({
  title: "Valparai Tour Packages & Prices – 1, 2, 3 & 4 Day Trips",
  description:
    "Compare Valparai tour package prices: 1 day from ₹1,500, 2 days ₹2,500 and 3 days with Athirapalli ₹4,000 per person for a group of 4, with local guide and private vehicle.",
  path: "/packages",
});

export const revalidate = 3600;

export default async function PackagesPage() {
  const packages = await getMergedPackages();
  
  return (
    <main className="min-h-screen bg-background">
      <section className="section-padding container-wide space-y-10">
        <SectionHeading
          eyebrow="Our Packages"
          headingLevel="h1"
          title="Valparai Tour Packages and Prices"
          description="1, 2 and 3 day private Valparai packages with Pollachi pickup. Prices shown per person for your group size; food, entry tickets and checkpost charges are extra."
        />
        <PackagesTabsClient packages={packages} />
      </section>
    </main>
  );
}
