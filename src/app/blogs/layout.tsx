import type { ReactNode } from "react";
import { pageMetadata } from "@/lib/seo";

// The blogs listing is a client component, so its metadata lives here.
// Individual posts override this with generateMetadata in [slug]/page.tsx.
export const metadata = pageMetadata({
  title: "Valparai Travel Guide – Places & Itineraries | Valparai Wanderer Tours",
  description:
    "Practical Valparai travel guides by local tour experts: best places to visit, viewpoints, waterfalls and 1, 2 and 3 day trip ideas from Pollachi.",
  path: "/blogs",
});

export default function BlogsLayout({ children }: { children: ReactNode }) {
  return children;
}
