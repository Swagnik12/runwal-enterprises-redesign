import Link from "next/link";

import { DesktopNavigation } from "@/components/layout/desktop-nav";
import { MobileNav } from "@/components/layout/mobile-nav";
import { Logo } from "@/components/layout/logo";
import { Container } from "@/components/ui/container";
import { enquiryHref } from "@/lib/site";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-navy/10 bg-ivory/90 backdrop-blur-xl">
      <Container className="flex h-[4.5rem] items-center justify-between gap-4 lg:h-20">
        <Logo className="shrink-0" />

        <DesktopNavigation />

        <div className="flex items-center gap-3">
          <Link
            className="hidden h-11 items-center justify-center border border-navy bg-navy px-6 text-[0.64rem] font-medium uppercase tracking-[0.24em] text-ivory transition-colors duration-300 ease-editorial hover:border-gold hover:bg-gold hover:text-navy sm:inline-flex"
            href={enquiryHref}
          >
            Enquire
          </Link>
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
