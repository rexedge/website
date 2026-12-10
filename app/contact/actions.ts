"use server";

import { Resend } from "resend";
import { z } from "zod";
import { contactPage, site } from "@/content/site";

export type ContactField = "name" | "company" | "email" | "phone" | "projectType" | "budget" | "message";

export type ContactState = {
  status: "idle" | "invalid" | "failed" | "success";
  errors?: Partial<Record<ContactField, string>>;
  /** What the visitor typed, so the form keeps it after a failed attempt. */
  values?: Partial<Record<ContactField, string>>;
  /** Changes on every successful send, so the form can tell one success from the next. */
  sentAt?: number;
};

const oneLine = (max: number) =>
  z
    .string()
    .trim()
    .max(max, `Keep this under ${max} characters.`)
    .regex(/^[^\r\n]*$/, "Use a single line.");

const schema = z.object({
  name: oneLine(120).min(1, "Enter your name."),
  company: oneLine(160),
  email: z.string().trim().pipe(z.email("Enter a valid email address.")),
  phone: oneLine(40),
  projectType: z
    .string()
    .refine((value) => contactPage.projectTypes.includes(value), "Choose a project type."),
  budget: z
    .string()
    .refine((value) => value === "" || contactPage.budgetRanges.includes(value), "Choose a budget range."),
  message: z
    .string()
    .trim()
    .min(10, "Tell us a little about the project.")
    .max(5000, "Keep the message under 5,000 characters."),
});

const fields: ContactField[] = ["name", "company", "email", "phone", "projectType", "budget", "message"];

export async function sendEnquiry(_previous: ContactState, formData: FormData): Promise<ContactState> {
  const values = Object.fromEntries(
    fields.map((field) => [field, String(formData.get(field) ?? "")]),
  ) as Record<ContactField, string>;

  // Honeypot: people never see this field, so anything in it came from a bot. Pretend it worked.
  if (String(formData.get("website") ?? "").trim() !== "") {
    return { status: "success", sentAt: Date.now() };
  }

  const parsed = schema.safeParse(values);
  if (!parsed.success) {
    const { fieldErrors } = z.flattenError(parsed.error);
    const errors: ContactState["errors"] = {};
    for (const field of fields) {
      const message = fieldErrors[field]?.[0];
      if (message) errors[field] = message;
    }
    return { status: "invalid", errors, values };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO;
  const from = process.env.CONTACT_FROM ?? "Rexedge website <onboarding@resend.dev>";

  if (!apiKey || !to) {
    console.error("Contact form: RESEND_API_KEY or CONTACT_TO is not set.");
    return { status: "failed", values };
  }

  const enquiry = parsed.data;
  const lines = [
    `Name: ${enquiry.name}`,
    `Company: ${enquiry.company || "Not given"}`,
    `Email: ${enquiry.email}`,
    `Phone: ${enquiry.phone || "Not given"}`,
    `Project type: ${enquiry.projectType}`,
    `Budget range: ${enquiry.budget || "Not given"}`,
    "",
    enquiry.message,
    "",
    `Sent from the contact form on ${site.domain}.`,
  ];

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to: to.split(",").map((address) => address.trim()),
      replyTo: enquiry.email,
      subject: `New enquiry: ${enquiry.projectType} from ${enquiry.name}`,
      text: lines.join("\n"),
    });

    if (error) {
      console.error("Contact form: Resend refused the message.", error);
      return { status: "failed", values };
    }
  } catch (error) {
    console.error("Contact form: could not reach Resend.", error);
    return { status: "failed", values };
  }

  return { status: "success", sentAt: Date.now() };
}
