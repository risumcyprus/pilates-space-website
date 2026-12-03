import { redirect } from "next/navigation";
import { BOOKING_PAGE_PATH } from "@/lib/booking";

// Temporary (3 Dec 2026): the booking page pointed at ThinkCRM's web version, which no longer
// exists. Until the page is redone, /booking leads to the /welcome landing with the app links.
export default function BookingPage() {
  redirect(BOOKING_PAGE_PATH);
}
