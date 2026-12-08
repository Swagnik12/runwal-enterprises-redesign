import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/ui/container";
import { ArrowRight, ArrowUpRight } from "@/components/ui/icons";
import {
  enquiryHref,
  projectCategories,
  projectCategoryHref,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "NRI Corner",
  description:
    "An informational starting point for overseas buyers exploring captured Runwal Enterprises project information. NRI services are not independently verified.",
};

const informationSteps = [
  {
    number: "01",
    title: "Explore the project list",
    description:
      "Browse the residential, commercial and retail categories in this concept. Locations appear only where supported by the reviewed records.",
    label: "Browse projects",
    href: "/projects",
  },
  {
    number: "02",
    title: "Review a captured project page",
    description:
      "7 Mahalaxmi is the first detailed project page in this concept. Its information is attributed to source captures, not independently verified.",
    label: "View 7 Mahalaxmi",
    href: "/projects/7-mahalaxmi",
  },
  {
    number: "03",
    title: "Review captured contact details",
    description:
      "The Contact & Enquiry page shows details transcribed from a source capture and a frontend-only form demonstration. No message is sent or stored.",
    label: "Contact & enquiry",
    href: enquiryHref,
  },
];

const faqs = [
  {
    question: "What NRI-specific support is confirmed?",
    answer:
      "The reviewed material identifies NRI buyers as an audience and includes an NRI Corner / NRI Information navigation label. It does not verify a dedicated NRI team, overseas office or specific support service, so none is claimed here.",
  },
  {
    question: "Can I send an enquiry through this page?",
    answer:
      "No. The Contact & Enquiry page includes a frontend-only form demonstration. It validates entries locally but does not transmit or store a message.",
  },
  {
    question: "Can I review projects by category?",
    answer:
      "Yes. The Projects page provides Residential, Commercial and Retail listings. Project names, categories and locations are shown only as supported by the available records.",
  },
  {
    question: "Are current prices, availability or purchase timelines shown?",
    answer:
      "No. This concept does not provide live inventory, prices, availability or purchase timelines, and it does not identify a verified channel for confirming current figures.",
  },
  {
    question: "Does this page explain remote buying or virtual property visits?",
    answer:
      "The reviewed captures do not document a remote purchase process, virtual viewing or overseas consultation service. This page does not represent that any of these are available.",
  },
  {
    question: "Does this page provide legal, tax, foreign-exchange or financing advice?",
    answer:
      "No. It is an informational concept only and does not provide legal, tax, regulatory, remittance, banking or loan advice.",
  },
];

function NriProjectImage() {
  return (
    <figure className="mx-auto w-full max-w-[42rem]">
      <div className="border border-navy/10 bg-white p-3 shadow-[0_32px_90px_-56px_rgba(23,38,56,0.5)] sm:p-5">
        <div className="relative aspect-[4/3] overflow-hidden bg-ivory">
          <Image
            alt="Runwal Bliss residential development, official project image."
            className="object-cover"
            fill
            sizes="(min-width: 1024px) 42vw, 100vw"
            src="/images/runwal/runwal-bliss.webp"
          />
        </div>
      </div>
      <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[0.58rem] font-medium uppercase tracking-[0.25em] text-navy/50">
        <span>Runwal Bliss</span>
        <span>Residential portfolio image</span>
      </figcaption>
    </figure>
  );
}

export default function NriCornerPage() {
  return (
    <>
      <section
        aria-labelledby="nri-title"
        className="overflow-hidden border-b border-navy/10 bg-ivory"
      >
        <Container className="grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1fr_0.92fr] lg:gap-16 lg:py-24">
          <div className="max-w-3xl">
            <p className="flex items-center gap-4 text-[0.62rem] font-medium uppercase tracking-[0.3em] text-navy/65">
              <span aria-hidden="true" className="h-px w-10 bg-gold" />
              Runwal Enterprises / NRI Corner
            </p>
            <h1
              className="mt-7 text-balance font-serif text-[clamp(3.2rem,8vw,7.1rem)] font-normal leading-[0.9] tracking-[-0.04em] text-navy"
              id="nri-title"
            >
              A clear first step, from{" "}
              <span className="italic text-bronze">wherever you are.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-charcoal/75 sm:text-lg sm:leading-9">
              An informational starting point for overseas buyers exploring
              Runwal Enterprises projects in Mumbai.
            </p>
            <p className="mt-4 max-w-xl text-xs leading-6 text-charcoal/55">
              The reviewed material identifies NRI buyers as an audience, but
              does not confirm dedicated NRI services or a remote purchase
              process. This concept makes no such claims.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                className="inline-flex min-h-12 items-center justify-center gap-3 border border-navy bg-navy px-5 text-[0.62rem] font-medium uppercase tracking-[0.22em] text-ivory transition-colors duration-300 hover:border-gold hover:bg-gold hover:text-navy"
                href="/projects"
              >
                Explore projects
                <ArrowRight className="size-4" />
              </Link>
              <Link
                className="inline-flex min-h-12 items-center justify-center gap-3 border border-navy/20 px-5 text-[0.62rem] font-medium uppercase tracking-[0.22em] text-navy transition-colors duration-300 hover:border-gold hover:text-bronze"
                href={enquiryHref}
              >
                Contact &amp; enquiry
                <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </div>
          <NriProjectImage />
        </Container>
      </section>

      <section
        aria-labelledby="audience-title"
        className="border-b border-navy/10 bg-white"
      >
        <Container className="grid gap-10 py-16 sm:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:py-28">
          <div>
            <p className="flex items-center gap-4 text-[0.62rem] font-medium uppercase tracking-[0.3em] text-navy/60">
              <span aria-hidden="true" className="h-px w-10 bg-gold" />
              For overseas buyers
            </p>
            <h2
              className="mt-6 max-w-xl text-balance font-serif text-[clamp(2.6rem,5.5vw,4.8rem)] font-normal leading-[0.95] tracking-[-0.035em] text-navy"
              id="audience-title"
            >
              Begin with the information you can review.
            </h2>
          </div>
          <div className="self-end">
            <p className="text-base leading-8 text-charcoal/75 sm:text-lg sm:leading-9">
              Looking at property in Mumbai from overseas can make clear
              information especially important. The assessment names trust,
              process clarity and remote enquiry as considerations for NRI
              buyers.
            </p>
            <p className="mt-5 text-base leading-8 text-charcoal/70 sm:text-lg sm:leading-9">
              The source captures do not describe an NRI service or explain how
              remote enquiries are handled. This page therefore focuses on
              navigating the project information available in the concept,
              while keeping unconfirmed details visible.
            </p>
            <p className="mt-6 border-l border-gold pl-4 text-xs leading-6 text-charcoal/55">
              Assessment context, not a verified description of company
              services.
            </p>
          </div>
        </Container>
      </section>

      <section
        aria-labelledby="categories-title"
        className="border-b border-navy/10 bg-ivory"
      >
        <Container className="py-16 sm:py-20 lg:py-28">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end lg:gap-20">
            <div>
              <p className="flex items-center gap-4 text-[0.62rem] font-medium uppercase tracking-[0.3em] text-navy/60">
                <span aria-hidden="true" className="h-px w-10 bg-gold" />
                Browse by category
              </p>
              <h2
                className="mt-6 max-w-2xl text-balance font-serif text-[clamp(2.6rem,5.5vw,4.8rem)] font-normal leading-[0.95] tracking-[-0.035em] text-navy"
                id="categories-title"
              >
                Find a starting point.
              </h2>
            </div>
            <p className="max-w-2xl text-base leading-8 text-charcoal/70 sm:text-lg sm:leading-9 lg:justify-self-end">
              Explore the categories represented in the project listing.
              Locations are shown only where the reviewed project records
              support them.
            </p>
          </div>

          <ul className="mt-10 grid border-y border-navy/15 md:grid-cols-3 md:divide-x md:divide-navy/15">
            {projectCategories.map((category) => (
              <li key={category.slug}>
                <Link
                  className="group flex min-h-24 items-center justify-between gap-5 border-b border-navy/15 px-1 py-5 transition-colors duration-300 hover:text-bronze focus-visible:text-bronze md:min-h-32 md:border-b-0 md:px-6 md:first:pl-0 md:last:pr-0"
                  href={projectCategoryHref(category.slug)}
                >
                  <span>
                    <span className="block text-[0.58rem] font-medium uppercase tracking-[0.24em] text-bronze">
                      {category.index} / Portfolio
                    </span>
                    <span className="mt-2 block font-serif text-3xl leading-tight text-navy sm:text-4xl">
                      {category.title}
                    </span>
                  </span>
                  <ArrowUpRight className="size-5 shrink-0 text-bronze transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-xs leading-6 text-charcoal/55">
            Project listings are informational and do not indicate live
            availability, pricing or status.
          </p>
        </Container>
      </section>

      <section
        aria-labelledby="journey-title"
        className="border-b border-navy/10 bg-white"
        id="journey"
      >
        <Container className="grid gap-10 py-16 sm:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:py-28">
          <div>
            <p className="flex items-center gap-4 text-[0.62rem] font-medium uppercase tracking-[0.3em] text-navy/60">
              <span aria-hidden="true" className="h-px w-10 bg-gold" />
              A route through this concept
            </p>
            <h2
              className="mt-6 max-w-xl text-balance font-serif text-[clamp(2.6rem,5.5vw,4.8rem)] font-normal leading-[0.95] tracking-[-0.035em] text-navy"
              id="journey-title"
            >
              Three useful next steps.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-7 text-charcoal/65">
              This is a path through available information, not a promise of a
              transaction or customer-support process.
            </p>
          </div>
          <ol className="border-t border-navy/15">
            {informationSteps.map((step) => (
              <li
                className="grid gap-4 border-b border-navy/15 py-6 sm:grid-cols-[3rem_1fr_auto] sm:items-center sm:gap-6 sm:py-7"
                key={step.number}
              >
                <span className="font-serif text-2xl text-bronze">
                  {step.number}
                </span>
                <div>
                  <h3 className="font-serif text-2xl leading-tight text-navy sm:text-3xl">
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-xl text-sm leading-7 text-charcoal/65">
                    {step.description}
                  </p>
                </div>
                <Link
                  className="inline-flex min-h-11 items-center gap-2 justify-self-start text-[0.6rem] font-medium uppercase tracking-[0.18em] text-bronze underline decoration-gold/60 underline-offset-4 transition-colors hover:text-navy sm:justify-self-end"
                  href={step.href}
                >
                  {step.label}
                  <ArrowRight className="size-4" />
                </Link>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section
        aria-labelledby="scope-title"
        className="border-b border-navy/10 bg-navy text-ivory"
      >
        <Container className="py-16 sm:py-20 lg:py-28">
          <div className="max-w-3xl">
            <p className="flex items-center gap-4 text-[0.62rem] font-medium uppercase tracking-[0.3em] text-gold">
              <span aria-hidden="true" className="h-px w-10 bg-gold" />
              Clarity about scope
            </p>
            <h2
              className="mt-6 text-balance font-serif text-[clamp(2.6rem,5.5vw,4.8rem)] font-normal leading-[0.95] tracking-[-0.035em]"
              id="scope-title"
            >
              What this concept can—and cannot—confirm.
            </h2>
          </div>

          <div className="mt-10 grid gap-10 border-t border-ivory/20 pt-8 md:grid-cols-2 md:gap-12">
            <div>
              <h3 className="font-serif text-2xl text-gold sm:text-3xl">
                Available to explore
              </h3>
              <ul className="mt-5 space-y-4">
                <li className="flex gap-4 text-sm leading-7 text-ivory/75">
                  <span aria-hidden="true" className="mt-3 h-px w-5 shrink-0 bg-gold" />
                  Project listings grouped as Residential, Commercial and
                  Retail.
                </li>
                <li className="flex gap-4 text-sm leading-7 text-ivory/75">
                  <span aria-hidden="true" className="mt-3 h-px w-5 shrink-0 bg-gold" />
                  Locations only where supported by the reviewed records.
                </li>
                <li className="flex gap-4 text-sm leading-7 text-ivory/75">
                  <span aria-hidden="true" className="mt-3 h-px w-5 shrink-0 bg-gold" />
                  A detailed 7 Mahalaxmi page that labels its source claims and
                  illustrative placeholders.
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-serif text-2xl text-gold sm:text-3xl">
                Not confirmed here
              </h3>
              <ul className="mt-5 space-y-4">
                <li className="flex gap-4 text-sm leading-7 text-ivory/75">
                  <span aria-hidden="true" className="mt-3 h-px w-5 shrink-0 bg-gold" />
                  Dedicated NRI staff, overseas offices or a remote buying
                  service.
                </li>
                <li className="flex gap-4 text-sm leading-7 text-ivory/75">
                  <span aria-hidden="true" className="mt-3 h-px w-5 shrink-0 bg-gold" />
                  Current prices, inventory, possession dates or virtual
                  appointments.
                </li>
                <li className="flex gap-4 text-sm leading-7 text-ivory/75">
                  <span aria-hidden="true" className="mt-3 h-px w-5 shrink-0 bg-gold" />
                  Legal, tax, regulatory, remittance, banking or financing
                  guidance.
                </li>
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <section
        aria-labelledby="faq-title"
        className="border-b border-navy/10 bg-ivory"
      >
        <Container className="grid gap-10 py-16 sm:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:py-28">
          <div>
            <p className="flex items-center gap-4 text-[0.62rem] font-medium uppercase tracking-[0.3em] text-navy/60">
              <span aria-hidden="true" className="h-px w-10 bg-gold" />
              Frequently asked
            </p>
            <h2
              className="mt-6 max-w-xl text-balance font-serif text-[clamp(2.6rem,5.5vw,4.8rem)] font-normal leading-[0.95] tracking-[-0.035em] text-navy"
              id="faq-title"
            >
              Before you take the next step.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-7 text-charcoal/65">
              Answers are limited to what the available source material and
              current concept can support.
            </p>
          </div>
          <div className="border-t border-navy/15">
            {faqs.map((faq) => (
              <details className="group border-b border-navy/15" key={faq.question}>
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-5 py-4 text-base text-navy marker:content-none focus-visible:outline-offset-4 [&::-webkit-details-marker]:hidden">
                  <span>{faq.question}</span>
                  <span
                    aria-hidden="true"
                    className="shrink-0 font-serif text-2xl text-bronze transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="max-w-2xl pb-5 pr-8 text-sm leading-7 text-charcoal/70">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      <section
        aria-labelledby="closing-title"
        className="bg-ivory"
      >
        <Container className="grid gap-8 py-16 sm:py-20 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-12 lg:py-24">
          <div>
            <p className="flex items-center gap-4 text-[0.62rem] font-medium uppercase tracking-[0.3em] text-navy/60">
              <span aria-hidden="true" className="h-px w-10 bg-gold" />
              Begin with what is available
            </p>
            <h2
              className="mt-6 max-w-3xl text-balance font-serif text-[clamp(2.7rem,6vw,5.5rem)] font-normal leading-[0.94] tracking-[-0.035em] text-navy"
              id="closing-title"
            >
              Explore the portfolio at your own pace.
            </h2>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-charcoal/65">
              This independent assessment concept does not send or store
              enquiries. Contact information in the shared footer remains to be
              confirmed.
            </p>
          </div>
          <div className="flex flex-col items-start gap-3 sm:flex-row lg:flex-col">
            <Link
              className="inline-flex min-h-12 items-center justify-center gap-3 border border-navy bg-navy px-5 text-[0.62rem] font-medium uppercase tracking-[0.22em] text-ivory transition-colors duration-300 hover:border-gold hover:bg-gold hover:text-navy"
              href="/projects"
            >
              Explore projects
              <ArrowRight className="size-4" />
            </Link>
            <Link
              className="inline-flex min-h-12 items-center justify-center gap-3 border border-navy/20 px-5 text-[0.62rem] font-medium uppercase tracking-[0.22em] text-navy transition-colors duration-300 hover:border-gold hover:text-bronze"
              href={enquiryHref}
            >
              Contact &amp; enquiry
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
