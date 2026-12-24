/**
 * Booking pre-selection shared by package cards, the itinerary modal and
 * the booking form. The chosen package id travels in the `?package=` query
 * param (so links/bookmarks keep it) and, when the form is already on the
 * page, through this tiny external store so it updates without a reload.
 */
export const BOOK_PACKAGE_EVENT = "vw:book-package";

let lastBookedPackageId: string | null = null;
const listeners = new Set<() => void>();

export function bookPackage(packageId: string) {
  lastBookedPackageId = packageId;
  listeners.forEach((listener) => listener());
  const contactSection = document.getElementById("contact-section");
  if (contactSection) {
    const url = new URL(window.location.href);
    url.searchParams.set("package", packageId);
    window.history.replaceState(null, "", url);
    window.dispatchEvent(
      new CustomEvent<string>(BOOK_PACKAGE_EVENT, { detail: packageId }),
    );
    (document.getElementById("booking-form") ?? contactSection).scrollIntoView(
      { behavior: "smooth" },
    );
  } else {
    window.location.href = `/?package=${encodeURIComponent(packageId)}#booking`;
  }
}

/** For useSyncExternalStore in the booking form. */
export function subscribeBookedPackage(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getBookedPackageSnapshot(): string | null {
  return (
    lastBookedPackageId ??
    new URLSearchParams(window.location.search).get("package")
  );
}

export function getBookedPackageServerSnapshot(): string | null {
  return null;
}
