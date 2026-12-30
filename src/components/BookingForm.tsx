"use client";

import { useState, useMemo, useSyncExternalStore } from "react";
import {
  User,
  Phone,
  Map,
  Users as UsersIcon,
  Calendar as CalendarIcon,
  Send,
  MessageCircle,
  ClipboardCheck,
  MapPin,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import {
  tourPackages,
  budgetPricing,
  package3DayPricing,
  package2DayAthirapalliPricing,
  package1DayPricing,
  package4DayPricing,
  packageAddOns,
  packageDays,
} from "@/lib/tour-data";
import {
  getBookedPackageServerSnapshot,
  getBookedPackageSnapshot,
  subscribeBookedPackage,
} from "@/lib/booking";
import { packageSlugById } from "@/lib/seo";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import PillBadge from "@/components/shared/pill-badge";

type Errors = Partial<
  Record<"name" | "phone" | "package" | "adults" | "date", string>
>;

/** Resolve a package id, slug or title (from ?package= or a card) to a title. */
function resolvePackageTitle(value: string | null): string | null {
  if (!value) return null;
  const pkg = tourPackages.find(
    (p) =>
      p.id === value || p.title === value || packageSlugById[p.id] === value,
  );
  return pkg?.title ?? null;
}

const steps = [
  {
    icon: MessageCircle,
    title: "Send a WhatsApp enquiry",
    text: "Fill this form — WhatsApp opens with your details ready.",
  },
  {
    icon: ClipboardCheck,
    title: "We confirm the details",
    text: "Availability, final price and advance are confirmed on WhatsApp before booking.",
  },
  {
    icon: MapPin,
    title: "Pollachi pickup",
    text: "Meet us at the agreed Pollachi pickup point and start your trip.",
  },
];

const BookingForm = () => {
  const [errors, setErrors] = useState<Errors>({});
  const [addFood, setAddFood] = useState(false);
  const [addTickets, setAddTickets] = useState(false);
  const [addCoimbatore, setAddCoimbatore] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    package: "",
    adults: "1",
    kids: "0",
    date: undefined as Date | undefined,
    message: "",
  });

  // Pre-select the package chosen on a card / itinerary modal / shared
  // link (?package=...). The user's own choice in the form wins.
  const bookedPackage = useSyncExternalStore(
    subscribeBookedPackage,
    getBookedPackageSnapshot,
    getBookedPackageServerSnapshot,
  );
  const effectivePackage =
    formData.package || resolvePackageTitle(bookedPackage) || "";

  const update = (patch: Partial<typeof formData>) => {
    setFormData((prev) => ({ ...prev, ...patch }));
    setErrors((prev) => {
      const next = { ...prev };
      (Object.keys(patch) as (keyof Errors)[]).forEach((key) => {
        delete next[key];
      });
      return next;
    });
  };

  // Price lookup. Per-person price depends on total group size, but child
  // pricing is not published, so the estimate covers adults only and says
  // children are confirmed on WhatsApp instead of charging them full price.
  const { pricePerPerson, adultsCount, kidsCount, totalPeople, estimate, foodTotal, ticketsTotal, coimbatoreTotal, tourDays, selectedPkg } =
    useMemo(() => {
      const pkg = tourPackages.find((p) => p.title === effectivePackage);
      const adults = Math.max(parseInt(formData.adults) || 0, 0);
      const kids = Math.max(parseInt(formData.kids) || 0, 0);
      const total = adults + kids;

      const pricingMap =
        pkg?.id === "package-2day-budget"
          ? budgetPricing
          : pkg?.id === "package-3day"
            ? package3DayPricing
            : pkg?.id === "package-2day-athirapalli"
              ? package2DayAthirapalliPricing
              : pkg?.id === "package-1day"
                ? package1DayPricing
                : pkg?.id === "package-4day"
                  ? package4DayPricing
                  : null;

      let perPerson = 0;
      if (pkg && pricingMap) {
        perPerson =
          pricingMap[total] ??
          pricingMap[
            Object.keys(pricingMap)
              .map(Number)
              .sort((a, b) => a - b)
              .at(-1)!
          ] ??
          0;
      } else if (pkg) {
        perPerson = parseInt(pkg.priceText.replace(/[^\d]/g, ""), 10) || 0;
      }

      const days = pkg ? packageDays(pkg.duration) : 1;
      const foodTotal = addFood
        ? packageAddOns.foodPerPersonPerDay * days * adults
        : 0;
      const ticketsTotal = addTickets
        ? packageAddOns.entryTicketsPerPerson * adults
        : 0;
      const coimbatoreTotal = addCoimbatore
        ? packageAddOns.coimbatorePickupDrop
        : 0;

      return {
        pricePerPerson: perPerson,
        adultsCount: adults,
        kidsCount: kids,
        totalPeople: total,
        estimate: perPerson * adults + foodTotal + ticketsTotal + coimbatoreTotal,
        foodTotal,
        ticketsTotal,
        coimbatoreTotal,
        tourDays: days,
        selectedPkg: pkg,
      };
    }, [effectivePackage, formData.adults, formData.kids, addFood, addTickets, addCoimbatore]);

  const validate = (): boolean => {
    const next: Errors = {};
    if (!formData.name.trim()) next.name = "Please enter your name.";
    const phoneDigits = formData.phone.replace(/[^\d]/g, "");
    if (!formData.phone.trim()) {
      next.phone = "Please enter your phone number.";
    } else if (phoneDigits.length < 10 || phoneDigits.length > 15) {
      next.phone = "Please enter a valid phone number with country code.";
    }
    if (!effectivePackage) next.package = "Please choose a package.";
    if (adultsCount < 1) next.adults = "At least 1 adult is required.";
    if (!formData.date) next.date = "Please choose your travel date.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const dateStr = formData.date ? format(formData.date, "PPP") : "";
    const estimateLines =
      selectedPkg && pricePerPerson > 0
        ? [
            `*Estimated price:* ₹${estimate.toLocaleString("en-IN")} ` +
              `(₹${pricePerPerson.toLocaleString("en-IN")} per person for a group of ${totalPeople}, ` +
              `${adultsCount} adult${adultsCount === 1 ? "" : "s"} included` +
              (kidsCount > 0
                ? `; ${kidsCount} child${kidsCount === 1 ? "" : "ren"} to be confirmed`
                : "") +
              `)`,
          ]
        : [`*Estimated price:* To be confirmed on WhatsApp`];

    const whatsappMessage = encodeURIComponent(
      [
        `*New Booking Request - Valparai Wanderer*`,
        ``,
        `*Name:* ${formData.name.trim()}`,
        `*Phone:* ${formData.phone.trim()}`,
        `*Package:* ${effectivePackage}`,
        `*Adults:* ${adultsCount}`,
        `*Kids:* ${kidsCount}`,
        `*Date:* ${dateStr}`,
        ...(addFood
          ? [`*Add-on Food:* Yes — ₹400/person/day × ${tourDays} day${tourDays === 1 ? "" : "s"} (1 breakfast + 1 dinner) = ₹${foodTotal.toLocaleString("en-IN")}`]
          : []),
        ...(addTickets
          ? [`*Add-on Entry Tickets:* Yes — ₹350/person (all tourist places) = ₹${ticketsTotal.toLocaleString("en-IN")}`]
          : []),
        ...(addCoimbatore
          ? [`*Add-on Coimbatore Pickup & Drop:* Yes — ₹3,000 extra`]
          : []),
        ...estimateLines,
        `*Message:* ${formData.message.trim() || "None"}`,
      ].join("\n"),
    );

    window.open(`https://wa.me/917904199605?text=${whatsappMessage}`, "_blank");
  };

  const errorText = (key: keyof Errors) =>
    errors[key] ? (
      <p id={`booking-${key}-error`} role="alert" className="text-xs font-medium text-red-600">
        {errors[key]}
      </p>
    ) : null;

  const labelClass = "text-muted-foreground font-medium";

  return (
    <Card
      id="booking-form"
      className="overflow-hidden rounded-3xl border-border/60 shadow-lg"
    >
      <CardHeader className="bg-muted/10 px-8 py-6 border-b">
        <div className="mb-4">
          <PillBadge color="gold">Reservation</PillBadge>
        </div>
        <CardTitle className="text-3xl font-bold tracking-tight text-foreground">
          Book your trip
        </CardTitle>
        <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
          Send a booking request on WhatsApp and our local team will confirm
          availability, final price and advance before your booking is fixed.
        </p>
      </CardHeader>
      <CardContent className="px-8 py-6">
        {/* How booking works */}
        <ol className="mb-6 grid gap-3 sm:grid-cols-3">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className="rounded-2xl border border-border/60 bg-muted/20 p-3.5"
            >
              <div className="flex items-center gap-2">
                <step.icon className="h-4 w-4 text-primary" />
                <p className="text-xs font-bold text-foreground">
                  {i + 1}. {step.title}
                </p>
              </div>
              <p className="mt-1.5 text-xs leading-5 text-muted-foreground">
                {step.text}
              </p>
            </li>
          ))}
        </ol>

        <form onSubmit={handleSubmit} noValidate className="grid gap-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2 text-sm flex flex-col">
              <label htmlFor="booking-name" className={labelClass}>
                Full Name <span className="text-red-500 ml-0.5">*</span>
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="booking-name"
                  name="name"
                  autoComplete="name"
                  required
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "booking-name-error" : undefined}
                  placeholder="Your Name"
                  className="h-10 rounded-md pl-9"
                  value={formData.name}
                  onChange={(e) => update({ name: e.target.value })}
                />
              </div>
              {errorText("name")}
            </div>
            <div className="space-y-2 text-sm flex flex-col">
              <label htmlFor="booking-phone" className={labelClass}>
                Phone Number <span className="text-red-500 ml-0.5">*</span>
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="booking-phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  required
                  aria-invalid={!!errors.phone}
                  aria-describedby={errors.phone ? "booking-phone-error" : undefined}
                  placeholder="+91 Phone"
                  className="h-10 rounded-md pl-9"
                  value={formData.phone}
                  onChange={(e) => update({ phone: e.target.value })}
                />
              </div>
              {errorText("phone")}
            </div>
          </div>

          <div className="space-y-2 text-sm flex flex-col">
            <label htmlFor="booking-package" className={labelClass}>
              Package <span className="text-red-500 ml-0.5">*</span>
            </label>
            <div className="relative">
              <Map className="absolute left-3 top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Select
                value={effectivePackage}
                onValueChange={(val) => update({ package: val || "" })}
              >
                <SelectTrigger
                  id="booking-package"
                  aria-invalid={!!errors.package}
                  aria-describedby={errors.package ? "booking-package-error" : undefined}
                  className="h-10 w-full rounded-md pl-9"
                >
                  <SelectValue placeholder="Choose package" />
                </SelectTrigger>
                <SelectContent>
                  {tourPackages.map((pkg) => (
                    <SelectItem key={pkg.id} value={pkg.title}>
                      {pkg.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            {errorText("package")}
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2 text-sm flex flex-col">
              <label htmlFor="booking-adults" className={labelClass}>
                Adults <span className="text-red-500 ml-0.5">*</span>
              </label>
              <div className="relative">
                <UsersIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="booking-adults"
                  name="adults"
                  type="number"
                  min="1"
                  required
                  aria-invalid={!!errors.adults}
                  aria-describedby={errors.adults ? "booking-adults-error" : undefined}
                  placeholder="Adults"
                  className="h-10 rounded-md pl-9"
                  value={formData.adults}
                  onChange={(e) => update({ adults: e.target.value })}
                />
              </div>
              {errorText("adults")}
            </div>
            <div className="space-y-2 text-sm flex flex-col">
              <label htmlFor="booking-kids" className={labelClass}>
                Kids
              </label>
              <div className="relative">
                <UsersIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="booking-kids"
                  name="kids"
                  type="number"
                  min="0"
                  placeholder="Kids"
                  className="h-10 rounded-md pl-9"
                  value={formData.kids}
                  onChange={(e) => update({ kids: e.target.value })}
                />
              </div>
            </div>
            <div className="space-y-2 text-sm flex flex-col">
              <label htmlFor="booking-date" className={labelClass}>
                Travel Date <span className="text-red-500 ml-0.5">*</span>
              </label>
              <Popover>
                <PopoverTrigger
                  id="booking-date"
                  aria-invalid={!!errors.date}
                  aria-describedby={errors.date ? "booking-date-error" : undefined}
                  className={cn(
                    "flex h-10 w-full items-center rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 pl-9 relative text-left font-normal",
                    !formData.date && "text-muted-foreground",
                  )}
                >
                  <CalendarIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  {formData.date ? (
                    format(formData.date, "PPP")
                  ) : (
                    <span>dd-mm-yyyy</span>
                  )}
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={formData.date}
                    onSelect={(date) => update({ date })}
                    disabled={(date) => {
                      const today = new Date();
                      today.setHours(0, 0, 0, 0);
                      return date < today;
                    }}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
              {errorText("date")}
            </div>
          </div>

          <fieldset className="space-y-2">
            <legend className="text-sm font-medium text-muted-foreground">
              Optional add-ons
            </legend>
            <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-border/60 bg-muted/20 p-3.5">
              <input
                type="checkbox"
                checked={addFood}
                onChange={(e) => setAddFood(e.target.checked)}
                className="mt-1 h-4 w-4 accent-emerald-700"
              />
              <span className="text-sm">
                <span className="font-semibold text-foreground">
                  Add Food — ₹400/person/day
                </span>
                <span className="block text-xs leading-5 text-muted-foreground">
                  1 breakfast + 1 dinner included each day
                  {selectedPkg ? ` (${tourDays} day${tourDays === 1 ? "" : "s"})` : ""}
                </span>
              </span>
            </label>
            <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-border/60 bg-muted/20 p-3.5">
              <input
                type="checkbox"
                checked={addTickets}
                onChange={(e) => setAddTickets(e.target.checked)}
                className="mt-1 h-4 w-4 accent-emerald-700"
              />
              <span className="text-sm">
                <span className="font-semibold text-foreground">
                  Add Entry Tickets — ₹350/person
                </span>
                <span className="block text-xs leading-5 text-muted-foreground">
                  Entry tickets for all tourist places included
                </span>
              </span>
            </label>
            <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-border/60 bg-muted/20 p-3.5">
              <input
                type="checkbox"
                checked={addCoimbatore}
                onChange={(e) => setAddCoimbatore(e.target.checked)}
                className="mt-1 h-4 w-4 accent-emerald-700"
              />
              <span className="text-sm">
                <span className="font-semibold text-foreground">
                  Coimbatore Pickup &amp; Drop — ₹3,000 extra
                </span>
                <span className="block text-xs leading-5 text-muted-foreground">
                  Instead of Pollachi pickup, we pick up and drop you in
                  Coimbatore
                </span>
              </span>
            </label>
          </fieldset>

          {selectedPkg && pricePerPerson > 0 && adultsCount > 0 && (
            <div className="rounded-2xl border border-[#D4AF37]/30 bg-[#D4AF37]/5 p-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#D4AF37]">
                    Estimated Price
                  </p>
                  <p className="text-2xl font-black text-foreground">
                    ₹{estimate.toLocaleString("en-IN")}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-medium text-muted-foreground">
                    ₹{pricePerPerson.toLocaleString("en-IN")} per person for
                    a group of {totalPeople}
                  </p>
                  <p className="text-xs font-medium text-muted-foreground">
                    For {adultsCount} adult{adultsCount === 1 ? "" : "s"}
                    {kidsCount > 0
                      ? ` · ${kidsCount} child${kidsCount === 1 ? "" : "ren"} priced on confirmation`
                      : ""}
                  </p>
                </div>
              </div>
              <p className="mt-2 text-xs leading-5 text-muted-foreground">
                Estimate only — add-ons you ticked are included above;
                forest checkpost charges are extra. Final price
                {kidsCount > 0 ? ", including children's pricing," : ""} is
                confirmed on WhatsApp before booking.
              </p>
            </div>
          )}

          {selectedPkg && pricePerPerson === 0 && (
            <div className="rounded-2xl border border-border/60 bg-muted/20 p-4 text-sm text-muted-foreground">
              This tour is priced after we plan your route — send the request
              and we will confirm the price on WhatsApp.
            </div>
          )}

          <div className="space-y-2 text-sm flex flex-col">
            <label htmlFor="booking-message" className={labelClass}>
              Special Requests
            </label>
            <Textarea
              id="booking-message"
              name="message"
              placeholder="Anything else you'd like us to know?"
              rows={4}
              className="rounded-md"
              value={formData.message}
              onChange={(e) => update({ message: e.target.value })}
            />
          </div>

          <Button type="submit" className="mt-2 h-11 rounded-xl">
            <Send className="h-4 w-4" /> Send booking request on WhatsApp
          </Button>
          <p className="text-center text-xs leading-5 text-muted-foreground">
            WhatsApp will open with your details filled in — press{" "}
            <span className="font-semibold text-foreground">Send</span> there
            to complete your request. Nothing is booked or charged until we
            confirm with you on WhatsApp.
          </p>
        </form>
      </CardContent>
    </Card>
  );
};

export default BookingForm;
