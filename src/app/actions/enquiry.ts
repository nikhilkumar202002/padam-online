"use server";

import { validateEnquiry, type EnquiryFields, type FieldErrors } from "@/lib/enquiry-schema";

export type EnquiryState =
  | { status: "idle" }
  | { status: "invalid"; errors: FieldErrors; message: string }
  | { status: "unavailable"; message: string }
  | { status: "error"; message: string }
  | { status: "sent"; message: string };

const MIN_FILL_MS = 2500;

/**
 * Server-side validation + spam checks, then delivery to the configured
 * enquiry endpoint. No endpoint configured → we say so honestly and never
 * pretend the message was delivered.
 *
 * Configure with ENQUIRY_WEBHOOK_URL (any HTTPS endpoint accepting JSON,
 * e.g. a form service, CRM webhook or automation tool).
 */
export async function submitEnquiry(_prev: EnquiryState, data: FormData): Promise<EnquiryState> {
  const get = (k: string) => String(data.get(k) ?? "").slice(0, 5000);

  // Spam protection: honeypot + minimum time on form.
  if (get("website")) return { status: "sent", message: "Thank you." };
  const started = Number(get("started"));
  if (started && Date.now() - started < MIN_FILL_MS) {
    return { status: "error", message: "That was very quick — please review your message and send it again." };
  }

  const fields: EnquiryFields = {
    name: get("name"),
    email: get("email"),
    phone: get("phone"),
    organisation: get("organisation"),
    country: get("country"),
    type: get("type"),
    message: get("message"),
  };
  const errors = validateEnquiry(fields);
  if (Object.keys(errors).length) {
    return { status: "invalid", errors, message: "A few details need your attention." };
  }

  const endpoint = process.env.ENQUIRY_WEBHOOK_URL;
  if (!endpoint) {
    return {
      status: "unavailable",
      message:
        "Our online enquiry service isn't connected yet, so this message was not sent. Please write to us directly using the email address alongside.",
    };
  }

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...fields, source: "padam-homepage", receivedAt: new Date().toISOString() }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`Endpoint responded ${res.status}`);
  } catch {
    return { status: "error", message: "We couldn't send your message just now. Please try again in a moment." };
  }
  return { status: "sent", message: "Thank you — your message has reached us. We'll be in touch soon." };
}
