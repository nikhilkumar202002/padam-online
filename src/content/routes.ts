/**
 * Where each CTA leads during the homepage phase. When dedicated pages are
 * built, change the value here (e.g. portfolio: "/portfolio") and every CTA
 * follows — no broken routes in the meantime.
 */
export const ROUTES = {
  world: "#origins",
  work: "#works",
  about: "#philosophy",
  practices: "#contact",
  contact: "#contact",
} as const;

/** Dispatch to pre-select an enquiry type in the contact form. */
export const ENQUIRY_EVENT = "padam:enquiry";
