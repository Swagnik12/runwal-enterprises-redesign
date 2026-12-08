import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { EnquiryForm } from "@/components/contact/enquiry-form";
import { Container } from "@/components/ui/container";
import { ArrowRight, ArrowUpRight } from "@/components/ui/icons";
import {
  projectCategories,
  projectCategoryHref,
  projectListings,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact & Enquiry",
  description:
    "Review source-captured Runwal Enterprises contact details, explore projects, or try the frontend-only enquiry form demonstration.",
};

function ContactProjectImage() {
  return (
    <figure className="mx-auto w-full max-w-[42rem]">
      <div className="border border-navy/10 bg-white p-3 shadow-[0_32px_90px_-56px_rgba(23,38,56,0.5)] sm:p-5">
        <div className="relative aspect-[4/3] overflow-hidden bg-ivory">
          <Image
            alt="Runwal BKC commercial development, official project image."
            className="object-cover"
            fill
            sizes="(min-width: 1024px) 42vw, 100vw"
            src="/images/runwal/runwal-bkc.webp"
          />
        </div>
      </div>
      <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[0.58rem] font-medium uppercase tracking-[0.25em] text-navy/50">
        <span>Runwal BKC</span>
        <span>Commercial portfolio image</span>
      </figcaption>
    </figure>
  );
}

export default function ContactPage() {
  return (
    <>
      <section
        aria-labelledby="contact-title"
        className="overflow-hidden border-b border-navy/10 bg-ivory"
      >
        <Container className="grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1fr_0.92fr] lg:gap-16 lg:py-24">
          <div className="max-w-3xl">
            <p className="flex items-center gap-4 text-[0.62rem] font-medium uppercase tracking-[0.3em] text-navy/65">
              <span aria-hidden="true" className="h-px w-10 bg-gold" />
              Runwal Enterprises / Contact &amp; Enquiry
            </p>
            <h1
              className="mt-7 text-balance font-serif text-[clamp(3.2rem,8vw,7.1rem)] font-normal leading-[0.9] tracking-[-0.04em] text-navy"
              id="contact-title"
            >
              A conversation, built on{" "}
              <span className="italic text-bronze">clarity.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-charcoal/75 sm:text-lg sm:leading-9">
              Tell us what you are exploring, or begin with the project list.
              The form below is an interactive demonstration only; it will not
              contact the company.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                className="inline-flex min-h-12 items-center justify-center gap-3 border border-navy bg-navy px-5 text-[0.62rem] font-medium uppercase tracking-[0.22em] text-ivory transition-colors duration-300 hover:border-gold hover:bg-gold hover:text-navy"
                href="#enquiry"
              >
                Start an enquiry
                <ArrowRight className="size-4" />
              </a>
              <Link
                className="inline-flex min-h-12 items-center justify-center gap-3 border border-navy/20 px-5 text-[0.62rem] font-medium uppercase tracking-[0.22em] text-navy transition-colors duration-300 hover:border-gold hover:text-bronze"
                href="/projects"
              >
                Explore projects
                <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </div>
          <ContactProjectImage />
        </Container>
      </section>

      <section
        aria-labelledby="contact-information-title"
        className="border-b border-navy/10 bg-white"
        id="contact-information"
      >
        <Container className="grid gap-10 py-16 sm:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:py-28">
          <div>
            <p className="flex items-center gap-4 text-[0.62rem] font-medium uppercase tracking-[0.3em] text-navy/60">
              <span aria-hidden="true" className="h-px w-10 bg-gold" />
              Captured contact details
            </p>
            <h2
              className="mt-6 max-w-xl text-balance font-serif text-[clamp(2.6rem,5.5vw,4.8rem)] font-normal leading-[0.95] tracking-[-0.035em] text-navy"
              id="contact-information-title"
            >
              Details from the original site footer.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-7 text-charcoal/65">
              The address, phone and email below are transcribed from a mobile
              capture of the original website footer dated 7 December 2026.
              They have not been independently reverified.
            </p>
            <p className="mt-4 max-w-md border-l border-gold pl-4 text-xs leading-6 text-charcoal/55">
              Business hours were not present in the reviewed capture.
            </p>
          </div>

          <dl className="border-y border-navy/15">
            <div className="grid gap-2 border-b border-navy/15 py-5 sm:grid-cols-[10rem_1fr] sm:gap-6 sm:py-6">
              <dt className="text-[0.6rem] font-medium uppercase tracking-[0.24em] text-bronze">
                Office address
              </dt>
              <dd>
                <address className="not-italic text-base leading-7 text-navy sm:text-lg">
                  Runwal &amp; Omkar Esquare, 4th Floor,
                  <br />
                  Off Eastern Express Highway,
                  <br />
                  Sion (E), Mumbai 400022
                </address>
              </dd>
            </div>
            <div className="grid gap-2 border-b border-navy/15 py-5 sm:grid-cols-[10rem_1fr] sm:gap-6 sm:py-6">
              <dt className="text-[0.6rem] font-medium uppercase tracking-[0.24em] text-bronze">
                Telephone
              </dt>
              <dd>
                <a
                  className="inline-flex min-h-11 items-center text-base text-navy underline decoration-gold/60 underline-offset-4 transition-colors hover:text-bronze sm:text-lg"
                  href="tel:+912269315167"
                >
                  +91 22 6931 5167
                </a>
              </dd>
            </div>
            <div className="grid gap-2 py-5 sm:grid-cols-[10rem_1fr] sm:gap-6 sm:py-6">
              <dt className="text-[0.6rem] font-medium uppercase tracking-[0.24em] text-bronze">
                Email
              </dt>
              <dd>
                <a
                  className="inline-flex min-h-11 items-center break-all text-base text-navy underline decoration-gold/60 underline-offset-4 transition-colors hover:text-bronze sm:text-lg"
                  href="mailto:contact@runwalgroup.in"
                >
                  contact@runwalgroup.in
                </a>
              </dd>
            </div>
          </dl>
        </Container>
      </section>

      <section
        aria-labelledby="enquiry-title"
        className="scroll-mt-24 border-b border-navy/10 bg-ivory"
        id="enquiry"
      >
        <Container className="grid gap-10 py-16 sm:py-20 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16 lg:py-28">
          <div>
            <p className="flex items-center gap-4 text-[0.62rem] font-medium uppercase tracking-[0.3em] text-navy/60">
              <span aria-hidden="true" className="h-px w-10 bg-gold" />
              Enquiry demonstration
            </p>
            <h2
              className="mt-6 max-w-xl text-balance font-serif text-[clamp(2.6rem,5.5vw,4.8rem)] font-normal leading-[0.95] tracking-[-0.035em] text-navy"
              id="enquiry-title"
            >
              Tell us what you are looking for.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-7 text-charcoal/65">
              This form lets you try the enquiry experience and its validation.
              Submitting it will not transmit, share or save your information.
            </p>
            <p className="mt-5 max-w-md text-xs leading-6 text-charcoal/55">
              The captured original enquiry form included a consent prompt and
              CAPTCHA. Neither is included here because this demonstration
              makes no contact and sends no data.
            </p>
          </div>
          <EnquiryForm projects={projectListings} />
        </Container>
      </section>

      <section
        aria-labelledby="project-discovery-title"
        className="border-b border-navy/10 bg-white"
      >
        <Container className="py-16 sm:py-20 lg:py-28">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end lg:gap-20">
            <div>
              <p className="flex items-center gap-4 text-[0.62rem] font-medium uppercase tracking-[0.3em] text-navy/60">
                <span aria-hidden="true" className="h-px w-10 bg-gold" />
                Project discovery
              </p>
              <h2
                className="mt-6 max-w-2xl text-balance font-serif text-[clamp(2.6rem,5.5vw,4.8rem)] font-normal leading-[0.95] tracking-[-0.035em] text-navy"
                id="project-discovery-title"
              >
                Start with a place or a category.
              </h2>
            </div>
            <p className="max-w-2xl text-base leading-8 text-charcoal/70 sm:text-lg sm:leading-9 lg:justify-self-end">
              Browse the captured portfolio by category, or read the first
              detailed project page. Locations and project details are shown
              only where supported by the reviewed evidence.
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

          <div className="mt-8 flex flex-col gap-4 border-t border-navy/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-2xl text-sm leading-7 text-charcoal/65">
              Looking for a detailed example? 7 Mahalaxmi is presented with
              source-capture disclosures and official project imagery.
            </p>
            <Link
              className="inline-flex min-h-11 shrink-0 items-center gap-2 text-[0.62rem] font-medium uppercase tracking-[0.2em] text-bronze underline decoration-gold/60 underline-offset-4 transition-colors hover:text-navy"
              href="/projects/7-mahalaxmi"
            >
              View 7 Mahalaxmi
              <ArrowRight className="size-4" />
            </Link>
          </div>
          <Link
            className="mt-5 inline-flex min-h-11 items-center gap-2 text-[0.62rem] font-medium uppercase tracking-[0.2em] text-navy underline decoration-gold/60 underline-offset-4 transition-colors hover:text-bronze"
            href="/projects"
          >
            Browse all projects
            <ArrowRight className="size-4" />
          </Link>
        </Container>
      </section>

      <section
        aria-labelledby="closing-title"
        className="bg-navy text-ivory"
      >
        <Container className="grid gap-8 py-16 sm:py-20 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-12 lg:py-24">
          <div>
            <p className="flex items-center gap-4 text-[0.62rem] font-medium uppercase tracking-[0.3em] text-gold">
              <span aria-hidden="true" className="h-px w-10 bg-gold" />
              A considered next step
            </p>
            <h2
              className="mt-6 max-w-3xl text-balance font-serif text-[clamp(2.7rem,6vw,5.5rem)] font-normal leading-[0.94] tracking-[-0.035em]"
              id="closing-title"
            >
              Explore the places that shape the conversation.
            </h2>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-ivory/65">
              Contact details on this page are source-captured claims and have
              not been independently reverified. The enquiry form is a
              frontend-only demonstration.
            </p>
          </div>
          <Link
            className="inline-flex min-h-12 items-center justify-center gap-3 justify-self-start border border-ivory bg-ivory px-5 text-[0.62rem] font-medium uppercase tracking-[0.22em] text-navy transition-colors duration-300 hover:border-gold hover:bg-gold"
            href="/projects"
          >
            Explore projects
            <ArrowRight className="size-4" />
          </Link>
        </Container>
      </section>
    </>
  );
}
