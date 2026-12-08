import Link from "next/link";

import { Logo } from "@/components/layout/logo";
import { Container } from "@/components/ui/container";
import {
  conceptDisclaimer,
  enquiryHref,
  primaryNavigation,
  projectCategoryHref,
  projectCategories,
} from "@/lib/site";

export function Footer() {
  return (
    <footer
      className="scroll-mt-24 border-t border-navy/10 bg-navy text-ivory"
      id="contact"
    >
      <Container className="py-16 lg:py-20">
        <div className="flex flex-col gap-10 border-b border-ivory/15 pb-12 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[0.62rem] font-medium uppercase tracking-[0.32em] text-gold">
              Enquiries
            </p>
            <p className="mt-5 max-w-2xl font-serif text-[clamp(2.2rem,4.5vw,4rem)] leading-[0.98] tracking-[-0.02em] text-ivory">
              A considered home begins with a conversation.
            </p>
          </div>
          <Link
            className="inline-flex min-h-11 items-center gap-3 self-start border-b border-ivory/30 pb-2 text-[0.62rem] font-medium uppercase tracking-[0.28em] text-ivory/75 transition-colors duration-300 ease-editorial hover:border-gold hover:text-gold lg:self-auto"
            href="#main"
          >
            Back to top
            <span aria-hidden="true">↑</span>
          </Link>
        </div>

        <div className="grid gap-12 py-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.7fr_0.7fr_0.9fr]">
          <div className="sm:col-span-2 lg:col-span-1">
            <Logo tone="light" />
            <p className="mt-6 max-w-xs text-sm leading-7 text-ivory/65">
              A concept redesign exploring the residential, commercial and
              retail world of Runwal Enterprises in Mumbai.
            </p>
            <p className="mt-6 text-[0.6rem] font-medium uppercase tracking-[0.3em] text-gold">
              Mumbai · Maharashtra
            </p>
          </div>

          <div>
            <h2 className="text-[0.6rem] font-medium uppercase tracking-[0.3em] text-gold">
              Explore
            </h2>
            <ul className="mt-4">
              {primaryNavigation.map((item) => (
                <li key={item.href}>
                  <Link
                    className="inline-flex min-h-11 items-center text-sm text-ivory/70 transition-colors duration-300 ease-editorial hover:text-ivory"
                    href={item.href}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[0.6rem] font-medium uppercase tracking-[0.3em] text-gold">
              Portfolio
            </h2>
            <ul className="mt-4">
              {projectCategories.map((category) => (
                <li key={category.title}>
                  <Link
                    className="inline-flex min-h-11 items-center text-sm text-ivory/70 transition-colors duration-300 ease-editorial hover:text-ivory"
                    href={projectCategoryHref(category.slug)}
                  >
                    {category.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[0.6rem] font-medium uppercase tracking-[0.3em] text-gold">
              Contact / Enquiry
            </h2>
            <p className="mt-4 text-sm leading-7 text-ivory/70">
              Mumbai, Maharashtra
            </p>
            <Link
              className="mt-2 inline-flex min-h-11 items-center text-sm text-ivory/70 underline decoration-gold/50 underline-offset-4 transition-colors duration-300 ease-editorial hover:text-ivory"
              href={enquiryHref}
            >
              Contact / Enquiry
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-ivory/15 pt-8 text-xs leading-6 lg:flex-row lg:items-start lg:justify-between">
          <p className="shrink-0 text-ivory/45">
            Runwal Enterprises — concept study
          </p>
          <p className="max-w-2xl text-ivory/55">{conceptDisclaimer}</p>
        </div>
      </Container>
    </footer>
  );
}
