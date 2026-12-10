import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { Mail, MapPin, Phone, WhatsApp } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { PageIntro } from "@/components/sections";
import { contactPage, seo, site } from "@/content/site";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { buttonClass, container } from "@/lib/styles";
import { cn } from "@/lib/utils";

const { title, description } = seo.pages.contact;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/contact" },
  openGraph: { title, description, url: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />

      <PageIntro
        id="contact"
        label={contactPage.eyebrow}
        title={contactPage.title}
        lead={contactPage.lead}
        bordered={false}
      >
        {/* On phones, the quickest routes come before the form. */}
        <div className="mt-6 flex gap-3 lg:hidden">
          <a href={site.contact.whatsapp} className={buttonClass("primary", "flex-1 px-4")}>
            <WhatsApp size={18} />
            WhatsApp
          </a>
          <a href={site.contact.phoneHref} className={buttonClass("secondary", "flex-1 px-4")}>
            <Phone size={18} />
            Call
          </a>
        </div>
      </PageIntro>

      <section aria-label="Contact options" className="bg-white">
        <div className={cn(container, "flex flex-wrap items-start gap-12 pb-14 md:pb-24")}>
          <div className="min-w-0 flex-[999_1_560px]">
            <ContactForm />
          </div>

          <aside className="flex max-w-[400px] min-w-0 flex-[1_1_320px] flex-col gap-4 md:gap-6">
            <div className="rounded-card bg-mist p-6 md:p-7">
              <h2 className="text-h4 font-bold">Talk to us directly</h2>
              <ul className="mt-3 flex flex-col gap-2 md:mt-4">
                <li>
                  <a
                    href={`mailto:${site.contact.email}`}
                    className="inline-flex min-h-11 items-center gap-3 font-medium text-indigo hover:text-royal hover:underline"
                  >
                    <Mail size={20} />
                    {site.contact.email}
                  </a>
                </li>
                <li>
                  <a
                    href={site.contact.phoneHref}
                    className="inline-flex min-h-11 items-center gap-3 font-medium text-indigo hover:text-royal hover:underline"
                  >
                    <Phone size={20} />
                    {site.contact.phone}
                  </a>
                </li>
              </ul>
              <a href={site.contact.whatsapp} className={buttonClass("primary", "mt-4 w-full max-lg:hidden")}>
                <WhatsApp size={20} />
                Chat on WhatsApp
              </a>
              <div className="mt-6 flex gap-3 border-t border-line pt-5">
                <MapPin size={20} className="mt-0.5 shrink-0 text-royal" />
                <p className="leading-6">
                  <span className="block text-[13px] leading-5 font-semibold tracking-[0.06em] text-muted uppercase">
                    Office
                  </span>
                  {site.location.city}, {site.location.country}
                </p>
              </div>
            </div>

            <div className="rounded-card border border-line bg-white p-6 md:p-7">
              <h2 className="text-h4 font-bold">What happens next</h2>
              <ol className="mt-4 flex flex-col gap-4">
                {contactPage.nextSteps.map((step, index) => (
                  <li key={step} className="flex items-start gap-3 leading-6">
                    <span className="-mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-indigo text-[13px] font-bold text-white">
                      {index + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>

            <p className="text-[13px] leading-5 text-muted">
              {site.legalName} · CAC {site.registration.cac}
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
