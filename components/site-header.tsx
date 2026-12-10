import Link from "next/link";
import { Logo } from "@/components/logo";
import { MobileMenu } from "@/components/mobile-menu";
import { NavLinks } from "@/components/nav-links";
import { container } from "@/lib/styles";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  return (
    <header className="border-b border-line bg-white [view-transition-name:site-header]">
      <div className={cn(container, "flex h-[72px] items-center justify-between gap-6 lg:h-20")}>
        <Logo eager className="max-lg:[&_img]:size-10" />
        <nav aria-label="Main" className="hidden items-center gap-2 lg:flex">
          <NavLinks />
          <Link
            href="/contact"
            className="ml-3 inline-flex min-h-11 items-center rounded-icon bg-indigo px-5 text-[15px] font-semibold text-white transition-colors hover:bg-indigo-hover"
          >
            Start a project
          </Link>
        </nav>
        <MobileMenu />
      </div>
    </header>
  );
}
