import HomeContactSection from "@/components/home/contact-section";
import { MapPin } from "lucide-react";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact Valparai Wanderer Tours | Book on WhatsApp",
  description:
    "Plan your Valparai trip with a local expert. Call or WhatsApp +91 79041 99605, email valparaiwanderer@gmail.com. WhatsApp support 6 AM–10 PM, Pollachi pickup.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background">
      <HomeContactSection headingLevel="h1" title="Contact and Book Your Valparai Trip" />

      {/* Map Section */}
      <section className="section-padding border-b bg-background">
        <div className="container-wide">
          <div className="mb-10 text-center">
            <p className="mb-4 inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-primary dark:bg-primary/20 dark:text-primary">
              Location
            </p>
            <h2 className="text-3xl font-bold text-foreground">Pollachi Pickup Point</h2>
            <p className="mt-2 text-muted-foreground">
              Tours start with pickup in Pollachi, guided by our local
              Valparai team. Message us on WhatsApp and we will confirm the
              exact pickup point and time for your trip.
            </p>
          </div>
          <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl border border-border/60 shadow-sm transition-all duration-300 hover:shadow-md">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125406.10866907577!2d76.93608778684617!3d10.662493098730456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba836b8e3a241e3%3A0x6b9d6a36214ec042!2sPollachi%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1709230559648!5m2!1sen!2sin"
              width="100%"
              height="420"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="grayscale transition-all duration-500 hover:grayscale-0"
            ></iframe>
            <div className="flex items-center gap-5 bg-card p-6 sm:p-8">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <MapPin className="h-7 w-7" />
              </div>
              <div className="space-y-1">
                <p className="text-lg font-bold text-foreground">Pollachi, Tamil Nadu</p>
                <p className="text-sm font-medium text-muted-foreground sm:text-base">
                  Pickup point for Valparai tours · exact spot confirmed on WhatsApp
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
