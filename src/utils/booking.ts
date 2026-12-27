// Attributes for a <Button> that opens <BookingSheet> (rendered once in BaseLayout).
// The href is the no-JS fallback: the request form on the contact page.
import { withBase } from "./with_base";

export type BookingKind = "anmelden" | "probestunde" | "termin" | "casting" | "ticket";

export function booking(kind: BookingKind, group = "", details = "") {
  return {
    href: withBase("/kontakt#anfrage"),
    "data-booking-trigger": true,
    "data-booking-kind": kind,
    "data-booking-group": group,
    "data-booking-details": details,
  };
}
