import SectionHeading from "@/components/shared/section-heading";
import Link from "next/link";
import { brand } from "@/lib/site-content";
import { User } from "lucide-react";
import FeaturesSection from "@/components/shared/features-section";
import Image from "next/image";
import { getProfileImage } from "@/lib/cloudinary";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Valparai Wanderer Tours | Local Valparai Tour Experts",
  description:
    "Meet Johnson and the Valparai Wanderer Tours team — local guides planning safe, unhurried Valparai and Athirapalli trips for families, couples and groups.",
  path: "/about",
});

export default async function AboutPage() {
  const profileImageUrl = await getProfileImage();

  return (
    <main className="min-h-screen bg-background">
      <section className="section-padding relative overflow-hidden border-b bg-muted/40">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(16,185,129,0.12),transparent_32%),radial-gradient(circle_at_80%_80%,rgba(99,102,241,0.12),transparent_36%)]" />
        <div className="container-wide relative space-y-12">
          <SectionHeading
            eyebrow="About Us"
            headingLevel="h1"
            title="About Valparai Wanderer Tours"
            description={`${brand.name} creates polished local trips with trusted support, transparent pricing, and flexible planning for families, couples, and groups.`}
          />

          <div className="w-full overflow-hidden rounded-3xl border border-border/60 bg-background/80 shadow-md backdrop-blur">
            <div className="grid items-stretch md:grid-cols-2">
              {/* Profile Image */}
              <div className="relative flex min-h-[300px] w-full flex-col items-center justify-center bg-muted/60 md:min-h-[400px]">
                {profileImageUrl ? (
                  <Image 
                    src={profileImageUrl}
                    alt="Johnson, CEO - Valparai Wanderer"
                    fill
                    className="object-cover object-center"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                ) : (
                  <>
                    <User className="mb-3 h-16 w-16 text-muted-foreground/40" strokeWidth={1.5} />
                    <span className="text-sm font-medium text-muted-foreground/60">Profile Photo Placeholder</span>
                  </>
                )}
              </div>
              
              {/* Content */}
              <div className="flex flex-col justify-center p-8 sm:p-10 md:p-12">
                <div className="mb-5 inline-flex w-fit items-center rounded-full bg-primary/10 px-3.5 py-1.5 text-sm font-semibold text-primary">
                  2+ Years of Experience
                </div>
                <h2 className="mb-4 text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl text-balance">
                  Experience the Real Valparai, Not Just Visit It
                </h2>
                <div className="space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                  <p>
                    At Valparai Wanderer, we don&apos;t just plan trips — we create authentic local experiences that stay with you forever.
                  </p>
                  <p>
                    From misty tea estates to hidden waterfalls, every journey is carefully crafted with local expertise, trusted support, and transparent pricing — so you can relax and enjoy every moment.
                  </p>
                  <p>
                    Whether you&apos;re a couple, a family, or a group of friends, we make sure your Valparai trip feels personal, safe, and unforgettable.
                  </p>
                  <p className="pt-2 font-semibold text-foreground">
                    — Johnson, Founder & CEO
                  </p>
                </div>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={brand.whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-11 items-center rounded-xl bg-[#25d366] px-5 text-sm font-semibold text-white transition-all hover:brightness-95"
                  >
                    Book on WhatsApp
                  </a>
                  <Link
                    href="/packages"
                    className="inline-flex h-11 items-center rounded-xl border border-border bg-background px-5 text-sm font-semibold text-foreground transition-all hover:bg-muted/50"
                  >
                    View tour packages
                  </Link>
                </div>
                <div className="mt-6 flex items-center gap-4">
                  <a href="https://www.instagram.com/valparai_wanderer1" target="_blank" rel="noreferrer" className="flex h-11 w-11 items-center justify-center rounded-full bg-muted text-muted-foreground transition-all hover:scale-110 hover:bg-[#E1306C] hover:text-white hover:shadow-md" aria-label="Instagram">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                    </svg>
                  </a>
                  <a href="https://www.facebook.com/share/1Ct6crP7vG/" target="_blank" rel="noreferrer" className="flex h-11 w-11 items-center justify-center rounded-full bg-muted text-muted-foreground transition-all hover:scale-110 hover:bg-[#1877F2] hover:text-white hover:shadow-md" aria-label="Facebook">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                    </svg>
                  </a>
                  <a href="https://youtube.com/@valparai_wanderer1" target="_blank" rel="noreferrer" className="flex h-11 w-11 items-center justify-center rounded-full bg-muted text-muted-foreground transition-all hover:scale-110 hover:bg-[#FF0000] hover:text-white hover:shadow-md" aria-label="YouTube">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z" />
                      <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <FeaturesSection showHeading={false} className="py-0" />
        </div>
      </section>
    </main>
  );
}
