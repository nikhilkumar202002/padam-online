"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { ArrowRight, Loader2 } from "lucide-react";
import { submitEnquiry, type EnquiryState } from "@/app/actions/enquiry";
import { validateEnquiry, type EnquiryFields, type FieldErrors } from "@/lib/enquiry-schema";
import { ENQUIRY_TYPES } from "@/content/site";
import { ENQUIRY_EVENT } from "@/content/routes";

const FIELDS: { name: keyof EnquiryFields; label: string; type?: string; autoComplete?: string; required?: boolean; half?: boolean }[] = [
  { name: "name", label: "Full Name", autoComplete: "name", required: true, half: true },
  { name: "email", label: "Email Address", type: "email", autoComplete: "email", required: true, half: true },
  { name: "phone", label: "Phone Number", type: "tel", autoComplete: "tel", half: true },
  { name: "organisation", label: "Organisation", autoComplete: "organization", half: true },
  { name: "country", label: "Country", autoComplete: "country-name", half: true },
];

const readForm = (form: HTMLFormElement): EnquiryFields => {
  const d = new FormData(form);
  const g = (k: string) => String(d.get(k) ?? "");
  return { name: g("name"), email: g("email"), phone: g("phone"), organisation: g("organisation"), country: g("country"), type: g("type"), message: g("message") };
};

export function ContactForm() {
  const [state, action, pending] = useActionState<EnquiryState, FormData>(submitEnquiry, { status: "idle" });
  const [clientErrors, setClientErrors] = useState<FieldErrors>({});
  const form = useRef<HTMLFormElement>(null);
  const startedRef = useRef<HTMLInputElement>(null);
  const typeRef = useRef<HTMLSelectElement>(null);
  const status = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (startedRef.current) startedRef.current.value = String(Date.now());
    const onPick = (e: Event) => {
      if (typeRef.current) typeRef.current.value = (e as CustomEvent<string>).detail;
    };
    window.addEventListener(ENQUIRY_EVENT, onPick);
    return () => window.removeEventListener(ENQUIRY_EVENT, onPick);
  }, []);

  useEffect(() => {
    if (state.status !== "idle") status.current?.focus();
    if (state.status === "sent") form.current?.reset();
  }, [state]);

  const errors: FieldErrors = { ...(state.status === "invalid" ? state.errors : {}), ...clientErrors };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    const errs = validateEnquiry(readForm(e.currentTarget));
    setClientErrors(errs);
    if (Object.keys(errs).length) {
      e.preventDefault();
      const first = Object.keys(errs)[0];
      e.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    }
  };

  const clearError = (name: keyof EnquiryFields) => {
    if (!clientErrors[name]) return;
    setClientErrors((prev) => {
      const next = { ...prev };
      delete next[name];
      return next;
    });
  };

  const tone = {
    sent: "border-olive text-ivory",
    unavailable: "border-ochre text-ivory",
    error: "border-terracotta text-ivory",
    invalid: "border-terracotta text-ivory",
    idle: "",
  }[state.status];

  return (
    <form ref={form} action={action} onSubmit={onSubmit} noValidate className="grid gap-x-8 gap-y-7 sm:grid-cols-2" aria-describedby="form-note">
      {FIELDS.map((f) => (
        <label key={f.name} className={`field ${f.half ? "" : "sm:col-span-2"}`}>
          <span className="field-label">
            {f.label}
            {f.required && <span aria-hidden="true"> *</span>}
          </span>
          <input
            name={f.name}
            type={f.type ?? "text"}
            autoComplete={f.autoComplete}
            required={f.required}
            aria-invalid={errors[f.name] ? true : undefined}
            aria-describedby={errors[f.name] ? `${f.name}-error` : undefined}
            onChange={() => clearError(f.name)}
          />
          {errors[f.name] && (
            <span id={`${f.name}-error`} className="mt-2 block text-sm text-[#e8a58c]">
              {errors[f.name]}
            </span>
          )}
        </label>
      ))}

      <label className="field">
        <span className="field-label">
          Enquiry Type<span aria-hidden="true"> *</span>
        </span>
        <select
          name="type"
          required
          ref={typeRef}
          defaultValue=""
          onChange={() => clearError("type")}
          aria-invalid={errors.type ? true : undefined}
          aria-describedby={errors.type ? "type-error" : undefined}
        >
          <option value="" disabled>
            Choose one
          </option>
          {ENQUIRY_TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
        {errors.type && (
          <span id="type-error" className="mt-2 block text-sm text-[#e8a58c]">
            {errors.type}
          </span>
        )}
      </label>

      <label className="field sm:col-span-2">
        <span className="field-label">
          Project Description<span aria-hidden="true"> *</span>
        </span>
        <textarea
          name="message"
          required
          rows={4}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "message-error" : undefined}
          onChange={() => clearError("message")}
        />
        {errors.message && (
          <span id="message-error" className="mt-2 block text-sm text-[#e8a58c]">
            {errors.message}
          </span>
        )}
      </label>

      {/* spam protection */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Leave this empty
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <input ref={startedRef} type="hidden" name="started" defaultValue="" />

      <div className="flex flex-wrap items-center justify-between gap-6 sm:col-span-2">
        <p id="form-note" className="text-xs text-ivory/65">
          Fields marked * are required.
        </p>
        <button
          type="submit"
          disabled={pending}
          data-cursor="Send"
          className="group relative inline-flex items-center gap-4 overflow-hidden bg-ivory px-8 py-5 text-[0.8125rem] font-medium tracking-[0.16em] text-charcoal uppercase transition-colors duration-500 hover:text-ivory disabled:opacity-60"
        >
          <span aria-hidden="true" className="absolute inset-0 origin-bottom scale-y-0 bg-terracotta transition-transform duration-700 ease-[var(--ease-art)] group-hover:scale-y-100" />
          <span className="relative z-10 inline-flex items-center gap-4">
            {pending ? "Sending…" : "Start a Conversation"}
            {pending ? <Loader2 size={16} className="animate-spin" aria-hidden="true" /> : <ArrowRight size={16} strokeWidth={1.25} aria-hidden="true" />}
          </span>
        </button>
      </div>

      <div ref={status} tabIndex={-1} role="status" aria-live="polite" className="outline-none sm:col-span-2">
        {state.status !== "idle" && (
          <p className={`border-l-2 py-1 pl-4 text-sm ${tone}`}>{state.message}</p>
        )}
      </div>
    </form>
  );
}
