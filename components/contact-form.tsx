"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { sendEnquiry, type ContactField, type ContactState } from "@/app/contact/actions";
import { AlertCircle, ArrowRight, Check, WhatsApp } from "@/components/icons";
import { contactPage, site } from "@/content/site";
import { buttonClass } from "@/lib/styles";
import { cn } from "@/lib/utils";

const initialState: ContactState = { status: "idle" };

const control =
  "w-full rounded-control border bg-white px-3.5 text-copy text-ink placeholder:text-muted focus:border-royal focus:shadow-[0_0_0_3px_rgb(36_86_166/0.25)] focus:outline-none";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="flex items-center gap-1.5 text-[13px] leading-[18px] text-error">
      <AlertCircle size={14} className="shrink-0" />
      {message}
    </p>
  );
}

function Label({ htmlFor, children, optional }: { htmlFor: string; children: string; optional?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="text-small font-semibold">
      {children} {optional && <span className="font-normal text-muted">(optional)</span>}
    </label>
  );
}

export function ContactForm() {
  const [state, formAction, pending] = useActionState(sendEnquiry, initialState);
  const [dismissedAt, setDismissedAt] = useState<number | undefined>();
  const alertRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  const showSuccess = state.status === "success" && state.sentAt !== dismissedAt;
  const errors = state.errors ?? {};
  const values = state.values ?? {};
  const errorCount = Object.keys(errors).length;

  // Move focus to the message that explains what happened, so screen reader users hear it.
  useEffect(() => {
    if (state.status === "invalid" || state.status === "failed") alertRef.current?.focus();
    if (state.status === "success") successRef.current?.focus();
  }, [state]);

  const describedBy = (field: ContactField) => (errors[field] ? `${field}-error` : undefined);
  const border = (field: ContactField) => (errors[field] ? "border-error" : "border-line-strong");

  if (showSuccess) {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="flex flex-col items-start rounded-panel border border-line bg-white p-6 shadow-card md:p-10"
      >
        <span aria-hidden="true" className="flex size-14 items-center justify-center rounded-full bg-success-tint text-success">
          <Check size={28} />
        </span>
        <h2 className="mt-6 text-h3 font-bold">Message sent</h2>
        <p className="mt-2 text-body">Thank you. Here is what happens next:</p>
        <ol className="mt-6 flex flex-col gap-3">
          {contactPage.nextSteps.map((step, index) => (
            <li key={step} className="flex items-start gap-3 leading-6">
              <span className="-mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-mist text-[13px] font-bold text-indigo">
                {index + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>
        <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <button type="button" onClick={() => setDismissedAt(state.sentAt)} className={buttonClass("secondary")}>
            Send another message
          </button>
          <a href={site.contact.whatsapp} className={buttonClass("primary")}>
            <WhatsApp size={18} />
            Chat on WhatsApp
          </a>
        </div>
      </div>
    );
  }

  return (
    <form
      action={formAction}
      noValidate
      aria-labelledby="contact-form-title"
      className="relative rounded-panel border border-line bg-white p-6 shadow-card md:p-10"
    >
      <h2 id="contact-form-title" className="text-h3 font-bold">
        Tell us about your project
      </h2>
      <p className="mt-2 text-body">Fields marked optional can be left blank.</p>

      {state.status === "invalid" && (
        <div
          ref={alertRef}
          tabIndex={-1}
          role="alert"
          className="mt-6 flex gap-3 rounded-control border border-error bg-error-tint p-4 text-[15px] leading-6 font-semibold text-error"
        >
          <AlertCircle size={20} className="mt-0.5 shrink-0" />
          {errorCount === 1 ? "Check the highlighted field." : `Check the ${errorCount} highlighted fields.`}
        </div>
      )}

      {state.status === "failed" && (
        <div
          ref={alertRef}
          tabIndex={-1}
          role="alert"
          className="mt-6 flex gap-3 rounded-control border border-error bg-error-tint p-4 text-[15px] leading-6"
        >
          <AlertCircle size={20} className="mt-0.5 shrink-0 text-error" />
          <span>
            <strong className="text-error">We could not send your message.</strong> Please try again in a moment, or
            email <a href={`mailto:${site.contact.email}`} className="font-semibold text-indigo underline">{site.contact.email}</a>{" "}
            or message us on{" "}
            <a href={site.contact.whatsapp} className="font-semibold text-indigo underline">
              WhatsApp
            </a>
            .
          </span>
        </div>
      )}

      <div className="mt-8 grid gap-5 md:grid-cols-2 md:gap-6">
        <div className="flex flex-col gap-2">
          <Label htmlFor="name">Name</Label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            defaultValue={values.name}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={describedBy("name")}
            className={cn(control, "h-12", border("name"))}
          />
          <FieldError id="name-error" message={errors.name} />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="company" optional>
            Company
          </Label>
          <input
            id="company"
            name="company"
            autoComplete="organization"
            defaultValue={values.company}
            aria-invalid={Boolean(errors.company)}
            aria-describedby={describedBy("company")}
            className={cn(control, "h-12", border("company"))}
          />
          <FieldError id="company-error" message={errors.company} />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="email">Email</Label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            defaultValue={values.email}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={describedBy("email")}
            className={cn(control, "h-12", border("email"))}
          />
          <FieldError id="email-error" message={errors.email} />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="phone" optional>
            Phone
          </Label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            defaultValue={values.phone}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={describedBy("phone")}
            className={cn(control, "h-12", border("phone"))}
          />
          <FieldError id="phone-error" message={errors.phone} />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="projectType">Project type</Label>
          <select
            id="projectType"
            name="projectType"
            defaultValue={values.projectType ?? ""}
            aria-invalid={Boolean(errors.projectType)}
            aria-describedby={describedBy("projectType")}
            className={cn(control, "h-12", border("projectType"))}
          >
            <option value="">Choose one</option>
            {contactPage.projectTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          <FieldError id="projectType-error" message={errors.projectType} />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="budget" optional>
            Budget range
          </Label>
          <select
            id="budget"
            name="budget"
            defaultValue={values.budget ?? ""}
            aria-invalid={Boolean(errors.budget)}
            aria-describedby={describedBy("budget")}
            className={cn(control, "h-12", border("budget"))}
          >
            <option value="">Choose one</option>
            {contactPage.budgetRanges.map((range) => (
              <option key={range} value={range}>
                {range}
              </option>
            ))}
          </select>
          <FieldError id="budget-error" message={errors.budget} />
        </div>

        <div className="flex flex-col gap-2 md:col-span-2">
          <Label htmlFor="message">Message</Label>
          <textarea
            id="message"
            name="message"
            rows={6}
            defaultValue={values.message}
            placeholder="What do you need built, and by when?"
            aria-invalid={Boolean(errors.message)}
            aria-describedby={describedBy("message")}
            className={cn(control, "resize-y py-3 leading-6", border("message"))}
          />
          <FieldError id="message-error" message={errors.message} />
        </div>

        {/* Honeypot for bots: hidden from people and from screen readers. */}
        <div aria-hidden="true" className="absolute -left-[10000px] size-px overflow-hidden">
          <label htmlFor="website">Leave this field empty</label>
          <input id="website" name="website" tabIndex={-1} autoComplete="off" />
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
        <button type="submit" disabled={pending} aria-disabled={pending} className={buttonClass("primary")}>
          {pending ? "Sending…" : "Send message"}
          {!pending && <ArrowRight size={18} />}
        </button>
        <p className="text-small text-muted">We reply within one business day.</p>
      </div>
    </form>
  );
}
