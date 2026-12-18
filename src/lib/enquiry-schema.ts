import { ENQUIRY_TYPES } from "@/content/site";

export type EnquiryFields = {
  name: string;
  email: string;
  phone: string;
  organisation: string;
  country: string;
  type: string;
  message: string;
};

export type FieldErrors = Partial<Record<keyof EnquiryFields, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^[+()\-.\s\d]{6,20}$/;

/** Shared by the browser (instant feedback) and the server action (authority). */
export function validateEnquiry(f: EnquiryFields): FieldErrors {
  const e: FieldErrors = {};
  if (f.name.trim().length < 2) e.name = "Please tell us your full name.";
  if (f.name.length > 120) e.name = "That name is a little long — 120 characters at most.";
  if (!EMAIL.test(f.email.trim())) e.email = "Please enter a valid email address.";
  if (f.phone && !PHONE.test(f.phone.trim())) e.phone = "Please use digits, spaces and + ( ) - only.";
  if (f.organisation.length > 160) e.organisation = "160 characters at most.";
  if (f.country.length > 80) e.country = "80 characters at most.";
  if (!(ENQUIRY_TYPES as readonly string[]).includes(f.type)) e.type = "Please choose an enquiry type.";
  if (f.message.trim().length < 20) e.message = "A few more words, please — at least 20 characters.";
  if (f.message.length > 4000) e.message = "4,000 characters at most.";
  return e;
}
