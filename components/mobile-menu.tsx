"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { BirdShape } from "@/components/bird-shape";
import { ChevronRight, Close, Mail, Menu, Phone, WhatsApp } from "@/components/icons";
import { nav, site } from "@/content/site";
import { buttonClass } from "@/lib/styles";

/** The open menu on phones and tablets: a native modal dialog, so focus and Escape work without extra code. */
export function MobileMenu() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();

  // Close the menu after navigating to another page.
  useEffect(() => {
    dialogRef.current?.close();
  }, [pathname]);

  return (
    <>
      <button
        type="button"
        aria-label="Open menu"
        aria-haspopup="dialog"
        onClick={() => dialogRef.current?.showModal()}
        className="flex size-11 items-center justify-center rounded-icon border border-line-strong text-indigo lg:hidden"
      >
        <Menu size={22} />
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Menu"
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-white p-0 text-ink backdrop:bg-ink/40 lg:hidden"
      >
        <div className="relative flex min-h-full flex-col">
          <div className="flex h-[72px] items-center justify-end border-b border-line px-5">
            <span className="mr-auto font-display text-[19px] font-extrabold text-indigo">Menu</span>
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => dialogRef.current?.close()}
              className="flex size-11 items-center justify-center rounded-icon bg-indigo text-white"
            >
              <Close size={22} />
            </button>
          </div>

          <nav aria-label="Main" className="relative px-5 pt-4">
            <ul>
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={pathname === item.href ? "page" : undefined}
                    onClick={() => dialogRef.current?.close()}
                    className="flex min-h-16 items-center justify-between border-b border-line font-display text-[22px] leading-7 font-bold"
                  >
                    {item.label}
                    <ChevronRight className="text-royal" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="relative flex flex-col gap-3 px-5 pt-8">
            <Link href="/contact" onClick={() => dialogRef.current?.close()} className={buttonClass("primary")}>
              Start a project
            </Link>
            <div className="flex gap-3">
              <a href={site.contact.whatsapp} className={buttonClass("secondary", "flex-1 px-4")}>
                <WhatsApp size={18} />
                WhatsApp
              </a>
              <a href={site.contact.phoneHref} className={buttonClass("secondary", "flex-1 px-4")}>
                <Phone size={18} />
                Call
              </a>
            </div>
            <a
              href={`mailto:${site.contact.email}`}
              className="flex min-h-11 items-center justify-center gap-2.5 text-[15px] font-medium text-indigo"
            >
              <Mail size={18} />
              {site.contact.email}
            </a>
          </div>

          <BirdShape id="menu-shape" withTail={false} className="-right-24 -bottom-28 size-[300px]" />
          <p className="relative mt-auto px-5 py-6 text-[13px] leading-5 text-muted">
            CAC {site.registration.cac} · {site.location.city}, {site.location.country}
          </p>
        </div>
      </dialog>
    </>
  );
}
