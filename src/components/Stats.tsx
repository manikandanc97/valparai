"use client";

import { motion } from "framer-motion";
import { Camera, Clock3, MapPin, Tag } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { fadeInUp, staggerContainer } from "@/lib/animations";

// Final values are rendered directly in the HTML (no count-up from zero),
// so crawlers and no-JS visitors see the real figures. No rating is shown
// because there are no visible reviews on the site to back one up.
// Verifiable figures only (Instagram count checked Dec 2026; price/pickup
// from the published packages; hours as stated on the contact page).
// No rating or guest count is shown without reviews/data to back it up.
const stats = [
  {
    label: "Instagram community",
    display: "232K+",
    icon: Camera,
    color: "text-rose-500 dark:text-rose-400",
    bgColor: "bg-rose-100/50 dark:bg-rose-500/10",
    borderColor: "hover:border-rose-300/50 dark:hover:border-rose-500/30"
  },
  {
    label: "Packages from, per person",
    display: "₹1,500",
    icon: Tag,
    color: "text-amber-500 dark:text-amber-400",
    bgColor: "bg-amber-100/50 dark:bg-amber-500/10",
    borderColor: "hover:border-amber-300/50 dark:hover:border-amber-500/30"
  },
  {
    label: "Pickup point for tours",
    display: "Pollachi",
    icon: MapPin,
    color: "text-emerald-500 dark:text-emerald-400",
    bgColor: "bg-emerald-100/50 dark:bg-emerald-500/10",
    borderColor: "hover:border-emerald-300/50 dark:hover:border-emerald-500/30"
  },
  {
    label: "WhatsApp support, every day",
    display: "6AM–10PM",
    icon: Clock3,
    color: "text-blue-500 dark:text-blue-400",
    bgColor: "bg-blue-100/50 dark:bg-blue-500/10",
    borderColor: "hover:border-blue-300/50 dark:hover:border-blue-500/30"
  },
];

const Stats = () => {
  return (
    <section className="relative overflow-hidden bg-muted/30 py-8 sm:py-18">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_10%_20%,rgba(34,197,94,0.10),transparent_28%),radial-gradient(circle_at_90%_80%,rgba(59,130,246,0.10),transparent_28%)]" />
      <div className="container-wide relative">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mb-6 flex items-center justify-center"
        >
          <p className="rounded-full border border-border/60 bg-background/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground backdrop-blur">
            Local Valparai Team
          </p>
        </motion.div>
        
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer(0.1, 0)}
          className="relative grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-6"
        >
          {stats.map((stat, idx) => (
            <motion.div key={idx} variants={fadeInUp}>
              <Card 
                className={`group h-full overflow-hidden rounded-2xl border-border/60 bg-background/85 py-0 shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${stat.borderColor}`}
              >
                <CardContent className="flex items-start gap-3 p-4 sm:items-center sm:gap-4 sm:p-6">
                  <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 sm:h-14 sm:w-14 ${stat.bgColor} ${stat.color}`}>
                    <stat.icon className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={2.5} />
                  </div>
                  <div className="min-w-0 space-y-0.5">
                    <div className="whitespace-nowrap text-lg font-bold tracking-tight text-foreground sm:text-2xl">
{stat.display}
                    </div>
                    <p className="text-xs font-medium leading-snug text-muted-foreground sm:text-sm">{stat.label}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Stats;
