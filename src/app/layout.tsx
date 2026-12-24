import type { Metadata } from "next";
import { Outfit, Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { brand } from "@/lib/site-content";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { VercelToolbar } from "@vercel/toolbar/next";
import Navbar from "@/components/Navbar";
import JsonLd from "@/components/seo/json-ld";
import {
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  SITE_URL,
  travelAgencyJsonLd,
  websiteJsonLd,
} from "@/lib/seo";
import Footer from "@/components/layout/Footer";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  preload: true,
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600"],
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Valparai Tour Packages from ₹1,500 | Valparai Wanderer Tours",
    template: "%s | Valparai Wanderer Tours",
  },
  description:
    "Book 1, 2 and 3 day Valparai tour packages with local guides and private vehicle. Athirapalli trips and custom tours available. Call/WhatsApp +91 79041 99605.",
  keywords: [
    "Valparai tour packages",
    "Valparai tour package from Coimbatore",
    "Valparai tour package from Pollachi",
    "2 days Valparai tour package",
    "3 days Valparai Athirapalli tour package",
    "Monkey Falls",
    "Athirapalli Waterfalls",
    "Thalanar Viewpoint",
  ],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  verification: {
    google: "ahjGEWSk0cntBKejJjjH5-zHDn_LQPu8Q_0t1A5QDZc",
  },
  icons: {
    icon: [
      { url: "/icon.png", sizes: "32x32", type: "image/png" },
      { url: "/icon.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [
      { url: "/icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    title: "Valparai Tour Packages from ₹1,500 | Valparai Wanderer Tours",
    description:
      "1, 2 and 3 day Valparai tour packages with local guides, private vehicle and Athirapalli options.",
    url: SITE_URL,
    siteName: SITE_NAME,
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Valparai tea estates and misty hills",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Valparai Tour Packages from ₹1,500 | Valparai Wanderer Tours",
    description:
      "1, 2 and 3 day Valparai tour packages with local guides, private vehicle and Athirapalli options.",
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const shouldInjectToolbar = process.env.NODE_ENV === "development";

  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://res.cloudinary.com" />
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />
      </head>
      <body
        className={`${outfit.variable} ${inter.variable} font-sans antialiased transition-colors duration-300`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <Navbar />
          {children}
          <Footer />
          {/* Spacer so the mobile sticky bar never covers footer content */}
          <div aria-hidden className="h-[68px] bg-[#0a1210] sm:hidden" />
        </ThemeProvider>
        <JsonLd data={travelAgencyJsonLd} />
        <JsonLd data={websiteJsonLd} />
        <Analytics />
        <SpeedInsights />
        {shouldInjectToolbar && <VercelToolbar />}

        <a
          href={brand.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="group fixed bottom-5 right-5 z-50 hidden h-14 w-14 sm:flex items-center justify-center rounded-full bg-[#25d366] text-white shadow-lg shadow-[#25d366]/30 transition-all duration-300 hover:scale-110 hover:shadow-xl hover:shadow-[#25d366]/40 sm:bottom-7 sm:right-7"
          title="Chat with us on WhatsApp"
        >
          <span
            className="absolute inset-0 animate-ping rounded-full bg-[#25d366]/40"
            style={{ animationDuration: "2s" }}
          />
          <span
            className="absolute inset-[-3px] animate-pulse rounded-full border-2 border-[#25d366]/50"
            style={{ animationDuration: "2.5s" }}
          />
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="relative z-10 h-7 w-7 transition-transform duration-300 group-hover:rotate-12"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.414 0 .018 5.396.015 12.03c0 2.12.541 4.189 1.57 6.057L0 24l6.104-1.602a11.82 11.82 0 005.94 1.588h.005c6.637 0 12.032-5.396 12.036-12.03a11.83 11.83 0 00-3.535-8.508z" />
          </svg>
        </a>

        {/* Sticky mobile Call + WhatsApp bar (desktop keeps the floating button) */}
        <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 gap-2 border-t border-border/60 bg-background/95 p-2.5 backdrop-blur sm:hidden">
          <a
            href={brand.phoneHref}
            className="flex h-11 items-center justify-center gap-2 rounded-xl border border-border bg-background text-sm font-bold text-foreground"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
            Call now
          </a>
          <a
            href={brand.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-11 items-center justify-center gap-2 rounded-xl bg-[#25d366] text-sm font-bold text-white"
          >
            WhatsApp us
          </a>
        </div>
      </body>
    </html>
  );
}
