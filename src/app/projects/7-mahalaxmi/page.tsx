import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/ui/container";
import { ArrowRight } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "7 Mahalaxmi",
  description:
    "Captured project information for 7 Mahalaxmi at the junction of N.M. Joshi Marg and Sane Guruji Marg, Mumbai 400011. Concept redesign; details are not independently verified.",
};

const sectionLinks = [
  { href: "#overview", label: "Overview" },
  { href: "#configurations", label: "Configurations" },
  { href: "#amenities", label: "Amenities" },
  { href: "#floor-plans", label: "Floor plans" },
  { href: "#location", label: "Location" },
  { href: "#gallery", label: "Gallery" },
  { href: "#walkthrough", label: "Walkthrough" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#faqs", label: "FAQs" },
  { href: "#rera", label: "RERA information" },
];

const configurations = ["2 BHK", "3 BHK", "4 BHK"];

const capturedAmenities = [
  "Tennis court",
  "Outdoor game area",
  "Multipurpose hall",
  "Swimming pool with kids' pool",
  "Amphitheatre",
  "Senior citizens' corner",
  "Walking / jogging track",
  "Pickleball",
  "Padel court",
  "Mini golf",
];

const galleryStudies = [
  {
    id: "interior-study",
    title: "Residence interior",
    type: "Official photograph",
    src: "/images/runwal/7-mahalaxmi-interior-3.webp",
    alt: "Residence interior at 7 Mahalaxmi, from the official project photo gallery.",
  },
  {
    id: "grand-lobby",
    title: "Grand entrance lobby",
    type: "Artist's impression",
    src: "/images/runwal/7-mahalaxmi-gallery-grand-lobby.webp",
    alt: "Official artist's impression of the 7 Mahalaxmi grand entrance lobby.",
  },
  {
    id: "amphitheatre",
    title: "Amphitheatre",
    type: "Artist's impression",
    src: "/images/runwal/7-mahalaxmi-gallery-amphitheatre.webp",
    alt: "Official artist's impression of a 7 Mahalaxmi amphitheatre.",
  },
  {
    id: "walkthrough-still",
    title: "Project walkthrough still",
    type: "Artist's impression",
    src: "/images/runwal/7-mahalaxmi-walkthrough-still.webp",
    alt: "Official 7 Mahalaxmi walkthrough still showing an artist's impression of the tower.",
  },
];

const floorPlans = [
  {
    configuration: "3 BHK",
    src: "/images/runwal/7-mahalaxmi-plan-3bhk.jpg",
    alt: "Published 7 Mahalaxmi 3 BHK unit plan.",
  },
  {
    configuration: "4 BHK",
    src: "/images/runwal/7-mahalaxmi-plan-4bhk.jpg",
    alt: "Published 7 Mahalaxmi 4 BHK unit plan.",
  },
];

const faqs = [
  {
    question: "Which configurations appear in the captured source?",
    answer:
      "The captured labels are 2 BHK, 3 BHK and 4 BHK. No areas, prices or availability are stated on this page.",
  },
  {
    question: "What address appears in the source capture?",
    answer:
      "7 Mahalaxmi, junction of N.M. Joshi Marg and Sane Guruji Marg, Mumbai 400011.",
  },
  {
    question: "Are the RERA references independently verified?",
    answer:
      "No. They are transcribed from the captured project page and have not been independently verified.",
  },
  {
    question: "Are the floor plans and gallery images official?",
    answer:
      "The plans and images are reproduced from the official project page. Some gallery images are identified there as actual photographs; others are artist's impressions. The materials have not been independently verified.",
  },
];

function SectionHeading({
  id,
  index,
  label,
  title,
  description,
}: {
  id: string;
  index: string;
  label: string;
  title: string;
  description?: string;
}) {
  return (
    <div>
      <p className="flex items-center gap-4 text-[0.62rem] font-medium uppercase tracking-[0.3em] text-navy/60">
        <span aria-hidden="true" className="h-px w-10 bg-gold" />
        {index} / {label}
      </p>
      <h2
        className="mt-6 max-w-3xl text-balance font-serif text-[clamp(2.4rem,5vw,4.4rem)] font-normal leading-[0.96] tracking-[-0.03em] text-navy"
        id={id}
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-5 max-w-2xl text-base leading-7 text-charcoal/70 sm:text-lg sm:leading-8">
          {description}
        </p>
      ) : null}
    </div>
  );
}

export default function SevenMahalaxmiPage() {
  return (
    <>
      <section
        aria-labelledby="project-title"
        className="overflow-hidden border-b border-navy/10 bg-ivory"
      >
        <Container className="grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1fr_0.9fr] lg:gap-16 lg:py-24">
          <div className="max-w-2xl">
            <Link
              className="inline-flex min-h-11 items-center gap-2 text-[0.62rem] font-medium uppercase tracking-[0.25em] text-bronze transition-colors hover:text-navy"
              href="/projects?category=residential"
            >
              <span aria-hidden="true">←</span>
              Residential projects
            </Link>
            <p className="mt-8 flex items-center gap-4 text-[0.62rem] font-medium uppercase tracking-[0.3em] text-navy/60">
              <span aria-hidden="true" className="h-px w-10 bg-gold" />
              Residential / Mumbai
            </p>
            <h1
              className="mt-6 text-balance font-serif text-[clamp(3.4rem,9vw,7.5rem)] font-normal leading-[0.88] tracking-[-0.04em] text-navy"
              id="project-title"
            >
              7 <span className="italic text-bronze">Mahalaxmi</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-charcoal/75 sm:text-lg sm:leading-8">
              Junction of N.M. Joshi Marg and Sane Guruji Marg, Mumbai 400011.
            </p>
            <p className="mt-4 max-w-xl text-sm leading-7 text-charcoal/60">
              Information on this page reflects captured source material and
              has not been independently verified.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                className="inline-flex min-h-12 items-center justify-center gap-3 border border-navy bg-navy px-5 text-[0.62rem] font-medium uppercase tracking-[0.2em] text-ivory transition-colors hover:border-gold hover:bg-gold hover:text-navy"
                href="#configurations"
              >
                Explore configurations
                <ArrowRight className="size-4" />
              </a>
              <Link
                className="inline-flex min-h-12 items-center justify-center border border-navy/20 px-5 text-[0.62rem] font-medium uppercase tracking-[0.2em] text-navy transition-colors hover:border-gold"
                href="/projects"
              >
                All projects
              </Link>
            </div>
          </div>

          <figure className="mx-auto w-full max-w-[42rem]">
            <div className="relative aspect-[4/3] overflow-hidden border border-navy/10 bg-white">
              <Image
                alt="Residence interior at 7 Mahalaxmi, from the official project photo gallery."
                className="object-cover"
                fill
                sizes="(min-width: 1024px) 42vw, 100vw"
                src="/images/runwal/7-mahalaxmi-interior-2.webp"
              />
            </div>
            <figcaption className="mt-3 text-xs leading-5 text-charcoal/55">
              Official interior photograph. No verified exterior photograph
              was located among the reviewed project-page assets.
            </figcaption>
          </figure>
        </Container>
      </section>

      <Container className="py-5 sm:py-6">
        <nav aria-label="Project sections">
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
            {sectionLinks.map((section) => (
              <li key={section.href}>
                <a
                  className="inline-flex min-h-12 w-full items-center border border-navy/10 bg-white/70 px-3 text-xs font-medium text-navy transition-colors hover:border-gold hover:bg-white sm:px-4 sm:text-sm"
                  href={section.href}
                >
                  {section.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </Container>

      <section
        aria-labelledby="overview-title"
        className="scroll-mt-28 border-y border-navy/10 bg-white"
        id="overview"
      >
        <Container className="grid gap-8 py-16 sm:py-20 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:py-28">
          <SectionHeading
            id="overview-title"
            index="01"
            label="Overview"
            title="Project overview"
          />
          <div className="max-w-2xl self-end">
            <p className="text-base leading-8 text-charcoal/75 sm:text-lg">
              The captured project page presents 7 Mahalaxmi as a residential
              development and lists 2, 3 and 4 BHK configuration labels. The
              address shown in the source capture is at the junction of N.M.
              Joshi Marg and Sane Guruji Marg, Mumbai 400011.
            </p>
            <p className="mt-5 border-l border-gold pl-4 text-sm leading-7 text-charcoal/60">
              This concept page does not assert current availability, pricing,
              specifications or legal status.
            </p>
          </div>
        </Container>
      </section>

      <section
        aria-labelledby="configurations-title"
        className="scroll-mt-28 border-b border-navy/10"
        id="configurations"
      >
        <Container className="py-16 sm:py-20 lg:py-28">
          <SectionHeading
            id="configurations-title"
            index="02"
            label="Configurations"
            title="Captured home labels"
            description="The source capture displays these configuration labels. No unit areas, plans, current pricing or availability are included."
          />
          <ul className="mt-10 grid gap-3 sm:grid-cols-3">
            {configurations.map((configuration, index) => (
              <li
                className="flex min-h-36 items-end justify-between border border-navy/15 bg-white p-5 sm:min-h-48 sm:p-7"
                key={configuration}
              >
                <span className="font-serif text-4xl leading-none tracking-[-0.03em] text-navy sm:text-5xl">
                  {configuration}
                </span>
                <span className="text-[0.6rem] font-medium uppercase tracking-[0.2em] text-bronze">
                  0{index + 1}
                </span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section
        aria-labelledby="amenities-title"
        className="scroll-mt-28 border-b border-navy/10 bg-white"
        id="amenities"
      >
        <Container className="py-16 sm:py-20 lg:py-28">
          <SectionHeading
            id="amenities-title"
            index="03"
            label="Amenities"
            title="Amenities named in the reference"
            description="The official project page lists the following amenities. This concept does not imply that any facility is currently available."
          />
          <div className="mt-10 grid items-start gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
            <figure className="border border-navy/10 bg-white p-2 sm:p-3">
              <div className="relative aspect-[4/3] overflow-hidden bg-ivory">
                <Image
                  alt="Official artist's impression of a pool amenity at 7 Mahalaxmi."
                  className="object-cover"
                  fill
                  sizes="(min-width: 1024px) 36vw, 100vw"
                  src="/images/runwal/7-mahalaxmi-amenity-pool.webp"
                />
              </div>
              <figcaption className="px-2 py-3 text-xs leading-5 text-charcoal/55">
                Official artist&apos;s impression of a pool amenity.
              </figcaption>
            </figure>
            <ul className="grid gap-px border border-navy/15 bg-navy/15 sm:grid-cols-2">
              {capturedAmenities.map((amenity, index) => (
                <li
                  className="flex min-h-24 items-end justify-between gap-4 bg-ivory p-5 sm:min-h-28 sm:p-6"
                  key={amenity}
                >
                  <span className="max-w-[13rem] font-serif text-xl leading-tight text-navy sm:text-2xl">
                    {amenity}
                  </span>
                  <span
                    aria-hidden="true"
                    className="mb-1 h-px w-6 shrink-0 bg-gold"
                  />
                  <span className="sr-only">Amenity {index + 1}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section
        aria-labelledby="floor-plans-title"
        className="scroll-mt-28 border-b border-navy/10"
        id="floor-plans"
      >
        <Container className="py-16 sm:py-20 lg:py-28">
          <SectionHeading
            id="floor-plans-title"
            index="04"
            label="Floor plans"
            title="Floor-plan section"
            description="The official project page publishes the two unit plans below. Current specifications and availability are not independently verified."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {floorPlans.map((plan, index) => (
              <figure
                className="border border-navy/10 bg-white p-3 sm:p-5"
                key={plan.configuration}
              >
                <div className="relative aspect-[3/2] overflow-hidden bg-ivory">
                  <Image
                    alt={plan.alt}
                    className="object-contain"
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    src={plan.src}
                  />
                </div>
                <figcaption className="flex min-h-12 items-center justify-between gap-3 px-2 pt-3 text-xs text-charcoal/60">
                  <span>{plan.configuration} · published unit plan</span>
                  <span className="font-medium uppercase tracking-[0.16em] text-bronze">
                    Image 0{index + 1} / 02
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-4 text-xs leading-6 text-charcoal/55">
            Plan images are reproduced from the official project page and have
            not been independently checked against current approvals.
          </p>
        </Container>
      </section>

      <section
        aria-labelledby="location-title"
        className="scroll-mt-28 border-b border-navy/10 bg-white"
        id="location"
      >
        <Container className="grid gap-10 py-16 sm:py-20 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-20 lg:py-28">
          <SectionHeading
            id="location-title"
            index="05"
            label="Location"
            title="A captured Mumbai address"
            description="The source screenshot gives the project address as:"
          />
          <address className="not-italic">
            <p className="border-y border-navy/15 py-6 font-serif text-[clamp(1.7rem,3.8vw,3rem)] leading-tight text-navy">
              Junction of N.M. Joshi Marg and Sane Guruji Marg
            </p>
            <p className="mt-5 text-sm font-medium uppercase tracking-[0.22em] text-bronze">
              Mumbai 400011
            </p>
          </address>
        </Container>
      </section>

      <section
        aria-labelledby="gallery-title"
        className="scroll-mt-28 border-b border-navy/10"
        id="gallery"
      >
        <Container className="py-16 sm:py-20 lg:py-28">
          <SectionHeading
            id="gallery-title"
            index="06"
            label="Gallery"
            title="Project photography & imagery"
            description="The official project page provides interior photographs and project-specific artist's impressions. The distinction is shown with each image."
          />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {galleryStudies.map((item) => (
              <li key={item.id}>
                <figure className="border border-navy/10 bg-white p-2">
                  <div className="relative aspect-[4/3] overflow-hidden bg-ivory">
                    <Image
                      alt={item.alt}
                      className="object-cover"
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      src={item.src}
                    />
                  </div>
                  <figcaption className="flex min-h-11 items-center justify-between px-2 text-xs text-charcoal/60">
                    <span>{item.title}</span>
                    <span className="font-medium tracking-[0.12em] text-bronze">
                      {item.type}
                    </span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section
        aria-labelledby="walkthrough-title"
        className="scroll-mt-28 border-b border-navy/10 bg-navy text-ivory"
        id="walkthrough"
      >
        <Container className="grid gap-8 py-16 sm:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16 lg:py-24">
          <div>
            <p className="flex items-center gap-4 text-[0.62rem] font-medium uppercase tracking-[0.3em] text-gold">
              <span aria-hidden="true" className="h-px w-10 bg-gold" />
              07 / Walkthrough
            </p>
            <h2
              className="mt-6 max-w-xl font-serif text-[clamp(2.4rem,5vw,4.4rem)] leading-[0.96] tracking-[-0.03em]"
              id="walkthrough-title"
            >
              Walkthrough
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-ivory/70 sm:text-base">
              The official page links to a walkthrough. This is its project
              still; video playback is not embedded in this concept.
            </p>
          </div>
          <div className="relative aspect-video overflow-hidden border border-ivory/20 bg-ivory/5">
            <Image
              alt="Official artist's impression of the 7 Mahalaxmi tower from the project walkthrough."
              className="object-cover"
              fill
              sizes="(min-width: 1024px) 60vw, 100vw"
              src="/images/runwal/7-mahalaxmi-walkthrough-still.webp"
            />
            <span className="absolute inset-x-4 bottom-4 border border-navy/10 bg-ivory/95 px-4 py-3 text-center text-[0.58rem] font-medium uppercase tracking-[0.2em] text-navy sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 sm:whitespace-nowrap">
              Official walkthrough still · artist&apos;s impression
            </span>
          </div>
        </Container>
      </section>

      <section
        aria-labelledby="testimonials-title"
        className="scroll-mt-28 border-b border-navy/10 bg-white"
        id="testimonials"
      >
        <Container className="grid gap-8 py-16 sm:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16 lg:py-24">
          <SectionHeading
            id="testimonials-title"
            index="08"
            label="Testimonials"
            title="Testimonials"
          />
          <div className="border-l border-gold pl-5 sm:pl-8">
            <p className="max-w-2xl text-base leading-8 text-charcoal/75 sm:text-lg">
              The source audit records a seven-slide testimonial carousel. Its
              quotes and attributions are not reproduced in this concept page
              because approved testimonial copy was not supplied.
            </p>
          </div>
        </Container>
      </section>

      <section
        aria-labelledby="faqs-title"
        className="scroll-mt-28 border-b border-navy/10"
        id="faqs"
      >
        <Container className="grid gap-10 py-16 sm:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:py-28">
          <div>
            <SectionHeading
              id="faqs-title"
              index="09"
              label="FAQs"
              title="Project information"
            />
            <p className="mt-5 max-w-md text-sm leading-7 text-charcoal/60">
              The source capture contains 13 FAQ rows. These disclosures only
              cover details supported by the reviewed evidence.
            </p>
          </div>
          <div className="border-t border-navy/15">
            {faqs.map((faq) => (
              <details
                className="group border-b border-navy/15"
                key={faq.question}
              >
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-5 py-4 text-base text-navy marker:content-none [&::-webkit-details-marker]:hidden">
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
        aria-labelledby="rera-title"
        className="scroll-mt-28 border-b border-navy/10 bg-white"
        id="rera"
      >
        <Container className="py-16 sm:py-20 lg:py-28">
          <SectionHeading
            id="rera-title"
            index="10"
            label="RERA information"
            title="References shown in the capture"
            description="The source screenshot lists the following references. They are reproduced as captured source claims, not as confirmation of current registration or legal status."
          />
          <dl className="mt-10 grid gap-px border border-navy/15 bg-navy/15 sm:grid-cols-2">
            <div className="bg-ivory p-6 sm:p-8">
              <dt className="text-[0.6rem] font-medium uppercase tracking-[0.24em] text-bronze">
                Captured source reference / Tower 1
              </dt>
              <dd className="mt-4 break-all font-serif text-2xl tracking-[0.04em] text-navy sm:text-3xl">
                PR1170002400011
              </dd>
            </div>
            <div className="bg-ivory p-6 sm:p-8">
              <dt className="text-[0.6rem] font-medium uppercase tracking-[0.24em] text-bronze">
                Captured source reference / Tower 2
              </dt>
              <dd className="mt-4 break-all font-serif text-2xl tracking-[0.04em] text-navy sm:text-3xl">
                P51900079270
              </dd>
            </div>
          </dl>
          <p className="mt-5 max-w-3xl text-xs leading-6 text-charcoal/60">
            These references have not been checked against official records.
            Do not rely on them as legal advice or proof of registration.
          </p>
        </Container>
      </section>
    </>
  );
}
