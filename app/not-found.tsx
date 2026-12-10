import type { Metadata } from "next";
import Link from "next/link";
import { buttonClass, container, eyebrow } from "@/lib/styles";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section aria-labelledby="not-found-title" className="bg-white">
      <div className={cn(container, "py-24 md:py-32")}>
        <p className={cn(eyebrow, "mb-3")}>404</p>
        <h1 id="not-found-title" className="text-h1-sm font-extrabold md:text-h1">
          We could not find that page
        </h1>
        <p className="mt-4 max-w-[560px] text-lead-sm text-body md:text-lead">
          It may have moved. Try our work or services, or get in touch.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/" className={buttonClass("primary")}>
            Go to the home page
          </Link>
          <Link href="/work" className={buttonClass("secondary")}>
            See our work
          </Link>
        </div>
      </div>
    </section>
  );
}
