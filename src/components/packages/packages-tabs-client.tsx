"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import PackageCard from "@/components/PackageCard";
import { TourPackage } from "@/lib/tour-data";
import { bookPackage } from "@/lib/booking";

const ItineraryModal = dynamic(() => import("@/components/ItineraryModal"), {
  ssr: false,
});

/**
 * All real packages shown directly. The previous Premium/Luxury
 * "Coming Soon" tabs were removed — only bookable tours are listed.
 */
export default function PackagesTabsClient({
  packages,
}: {
  packages: TourPackage[];
}) {
  const [selectedPkg, setSelectedPkg] = useState<TourPackage | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = (pkg: TourPackage) => {
    setSelectedPkg(pkg);
    setIsModalOpen(true);
  };

  const handleBook = (packageId: string) => {
    setIsModalOpen(false);
    bookPackage(packageId);
  };

  return (
    <>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {packages.map((pkg) => (
          <PackageCard
            key={pkg.id}
            pkg={pkg}
            onViewPlan={openModal}
            onBook={handleBook}
          />
        ))}
      </div>

      <ItineraryModal
        pkg={selectedPkg}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onBook={handleBook}
      />
    </>
  );
}
