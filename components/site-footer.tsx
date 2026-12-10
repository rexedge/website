import { cacheLife } from "next/cache";
import Link from "next/link";
import { GitHub, Mail, Phone, WhatsApp } from "@/components/icons";
import { Logo } from "@/components/logo";
import { nav, site } from "@/content/site";
import { container } from "@/lib/styles";
import { cn } from "@/lib/utils";

/** Cached with the longest profile: the year refreshes within 30 days of New Year, or on the next deploy. */
async function getYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const year = await getYear();
  const contactLinks = [
    { href: `mailto:${site.contact.email}`, label: site.contact.email, Icon: Mail },
    { href: site.contact.phoneHref, label: site.contact.phone, Icon: Phone },
    { href: site.contact.whatsapp, label: "WhatsApp us", Icon: WhatsApp },
    { href: site.contact.github, label: "github.com/rexedge", Icon: GitHub },
  ];

  return (
    <footer className="border-t border-line bg-mist">
      <div className={cn(container, "pt-16 pb-8")}>
        <div className="flex flex-wrap gap-x-16 gap-y-10">
          <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-4">
            <Logo tile />
            <p className="max-w-[380px] text-[15px] leading-6 text-body">{site.description}</p>
            <p className="text-small font-semibold text-indigo">
              CAC {site.registration.cac} · {site.location.city}, {site.location.country}
            </p>
          </div>
          <nav aria-labelledby="footer-company" className="flex flex-[0_1_160px] flex-col">
            <h2 id="footer-company" className="mb-2 font-sans text-[13px] leading-5 font-semibold tracking-[0.08em] text-muted uppercase">
              Company
            </h2>
            <ul>
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="flex min-h-11 items-center text-[15px] hover:text-royal">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex flex-[0_1_280px] flex-col">
            <h2 className="mb-2 font-sans text-[13px] leading-5 font-semibold tracking-[0.08em] text-muted uppercase">
              Contact
            </h2>
            <ul>
              {contactLinks.map(({ href, label, Icon }) => (
                <li key={href}>
                  <a href={href} className="flex min-h-11 items-center gap-2.5 text-[15px] hover:text-royal">
                    <Icon size={18} className="shrink-0 text-royal" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-line-strong pt-6 text-small text-muted">
          <p>
            © {year} {site.legalName}. All rights reserved.
          </p>
          <p>Registered with the Corporate Affairs Commission, {site.registration.cac}</p>
        </div>
      </div>
    </footer>
  );
}
