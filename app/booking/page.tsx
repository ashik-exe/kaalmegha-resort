import type { Metadata } from "next";
import { BookingFlow } from "@/components/booking/BookingFlow";

export const metadata: Metadata = {
  title: "Reserve a villa",
  description:
    "Check dates and request a villa at Kaalmegha Country Club & Resort, Gazipur. Eleven villas from BDT 22,450 per night; check-in 1:00 PM, check-out 11:00 AM.",
  alternates: { canonical: "/booking" },
};

export default function BookingPage() {
  return (
    <div className="pt-[var(--header-h)]">
      <BookingFlow />
    </div>
  );
}
