import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/ui/container";
import { ArrowRight, ArrowUpRight } from "@/components/ui/icons";
import { enquiryHref } from "@/lib/site";

import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "About & Legacy",
  description:
    "Explore Runwal Enterprises' published history, development philosophy and residential, commercial and retail portfolio in this independent concept redesign.",
};

const legacyMilestones = [
  {
    year: "1978",
    name: "Runwal Park",
    imageSrc: "/images/runwal/runwal-park-1978.webp",
    imageAlt: "Archival image published with the official 1978 Group milestone.",
    description:
      "The official company history identifies Runwal Park in Mumbai as the beginning of the Runwal Group.",
  },
  {
    year: "2008",
    name: "Runwal Euphoria",
    imageSrc: "/images/runwal/runwal-euphoria-timeline.webp",
    imageAlt: "Runwal Euphoria, featured in the official legacy timeline.",
    description:
      "The published legacy timeline records Runwal Euphoria, a residential development in Pune.",
  },
  {
    year: "2010",
    name: "Runwal Greens",
    imageSrc: "/images/runwal/runwal-greens-timeline.webp",
    imageAlt: "Runwal Greens, featured in the official legacy timeline.",
    description:
      "Runwal Greens in Mulund is recorded as a milestone in the published timeline.",
  },
];

const recognitions = [
  {
    id: "residential-developer",
    year: "2021",
    title: "Developer of the Year (Residential)",
    attribution: "Runwal Enterprises",
  },
  {
    id: "residential-developer-2020",
    year: "2020",
    title: "Developer of the Year (Residential)",
    attribution: "Runwal Enterprises",
  },
  {
    id: "integrated-township",
    year: "2020",
    title: "Integrated Township of the Year",
    attribution: "Runwal Gardens",
  },
];

const boardMembers = [
  {
    name: "Subodh Subhash Runwal",
    title: "Chairman and Managing Director",
    imageSrc: "/images/runwal/subodh-subhash-runwal.webp",
  },
  {
    name: "Pradumna Kanodia",
    title: "Non-Executive Director",
    imageSrc: "/images/runwal/pradumna-kanodia.webp",
  },
  {
    name: "Lucy Roychoudhury",
    title: "Non-Executive Director",
    imageSrc: "/images/runwal/lucy-roychoudhury.webp",
  },
  {
    name: "Sidharth Kapur",
    title: "Non-Executive Independent Director",
    imageSrc: "/images/runwal/sidharth-kapur.webp",
  },
  {
    name: "Aparna Chaturvedi",
    title: "Non-Executive Independent Director",
    imageSrc: "/images/runwal/aparna-chaturvedi.webp",
  },
  {
    name: "Mukesh Gupta",
    title: "Non-Executive Independent Director",
    imageSrc: "/images/runwal/mukesh-gupta.webp",
  },
];

const leadershipMembers = [
  {
    name: "Subhash Runwal",
    title: "Founder",
    imageSrc: "/images/runwal/subhash-runwal.webp",
  },
  {
    name: "Sidharth Runwal",
    title: "Director",
    imageSrc: "/images/runwal/sidharth-runwal.webp",
  },
  {
    name: "Snehal Runwal",
    title: "Director",
    imageSrc: "/images/runwal/snehal-runwal.webp",
  },
  {
    name: "Chanakya Chakravarti",
    title: "Senior Advisor, Annuity Assets and Institutional Partnerships",
    imageSrc: "/images/runwal/chanakya-chakravarti.webp",
  },
  {
    name: "Shashi Bhushan",
    title: "Chief Financial Officer",
    imageSrc: "/images/runwal/shashi-bhushan.webp",
  },
  {
    name: "Saurabh Natu",
    title: "Chief Executive Officer",
    imageSrc: "/images/runwal/saurabh-natu.webp",
  },
  {
    name: "Milind Kelkar",
    title: "Chief Operations Officer",
    imageSrc: "/images/runwal/milind-kelkar.webp",
  },
  {
    name: "Balwinder Singh Reen",
    title: "Chief Sales Officer",
    imageSrc: "/images/runwal/balwinder-singh-reen.webp",
  },
  {
    name: "Abhishek Jain",
    title: "Company Secretary and Compliance Officer",
    imageSrc: "/images/runwal/abhishek-jain.webp",
  },
];

function PeopleSection({
  id,
  index,
  label,
  title,
  description,
  people,
}: {
  id: string;
  index: string;
  label: string;
  title: string;
  description: string;
  people: {
    name: string;
    title: string;
    imageSrc: string;
  }[];
}) {
  return (
    <section
      aria-labelledby={`${id}-title`}
      className="scroll-mt-24 border-b border-navy/10 bg-white"
      id={id}
    >
      <Container className="grid gap-8 py-16 sm:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:py-24">
        <div>
          <p className="flex items-center gap-4 text-[0.62rem] font-medium uppercase tracking-[0.3em] text-navy/60">
            <span aria-hidden="true" className="h-px w-10 bg-gold" />
            {index} / {label}
          </p>
          <h2
            className="mt-6 max-w-xl font-serif text-[clamp(2.4rem,5vw,4.2rem)] font-normal leading-[0.96] tracking-[-0.03em] text-navy"
            id={`${id}-title`}
          >
            {title}
          </h2>
          <p className="mt-5 max-w-md text-sm leading-7 text-charcoal/65">
            {description}
          </p>
        </div>
        <ul className="grid content-start gap-px border border-navy/15 bg-navy/15 sm:grid-cols-2">
          {people.map((person) => (
            <li
              className="grid min-h-32 grid-cols-[6rem_1fr] bg-ivory"
              key={person.name}
            >
              <div className="relative min-h-32 overflow-hidden bg-navy/5">
                <Image
                  alt={`Portrait of ${person.name}.`}
                  className="object-cover"
                  fill
                  sizes="(min-width: 640px) 12vw, 25vw"
                  src={person.imageSrc}
                />
              </div>
              <div className="flex min-w-0 flex-col justify-center p-4 sm:p-5">
                <h3 className="font-serif text-lg leading-tight text-navy sm:text-xl">
                  {person.name}
                </h3>
                <p className="mt-2 text-xs leading-5 text-charcoal/65">
                  {person.title}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

function RunwalLegacyImage() {
  return (
    <figure className="mx-auto w-full max-w-[42rem]">
      <div className="relative aspect-[4/5] overflow-hidden border border-navy/10 bg-white shadow-[0_32px_90px_-56px_rgba(23,38,56,0.5)]">
        <Image
          alt="Archival image accompanying the official Runwal Group history entry for 1978."
          className="object-cover"
          fill
          sizes="(min-width: 1024px) 42vw, 100vw"
          src="/images/runwal/runwal-park-1978.webp"
        />
      </div>
      <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[0.58rem] font-medium uppercase tracking-[0.25em] text-navy/50">
        <span>Official legacy timeline · 1978</span>
        <span>Archival image</span>
      </figcaption>
    </figure>
  );
}

export default function AboutPage() {
  return (
    <>
      <section
        aria-labelledby="about-title"
        className="overflow-hidden border-b border-navy/10 bg-ivory"
      >
        <Container className="grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1fr_0.92fr] lg:gap-16 lg:py-24">
          <div className={styles.heroEnter}>
            <p className="flex items-center gap-4 text-[0.62rem] font-medium uppercase tracking-[0.3em] text-navy/65">
              <span aria-hidden="true" className="h-px w-10 bg-gold" />
              About Runwal Enterprises · Mumbai
            </p>
            <h1
              className="mt-7 max-w-3xl text-balance font-serif text-[clamp(3.35rem,8.5vw,7.3rem)] font-normal leading-[0.9] tracking-[-0.04em] text-navy"
              id="about-title"
            >
              A legacy shaped around{" "}
              <span className="italic text-bronze">life.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-charcoal/75 sm:text-lg sm:leading-9">
              The Runwal Group&apos;s published history begins with Runwal Park in
              Mumbai in 1978, and continues through residential, commercial
              and retail development.
            </p>
            <p className="mt-4 max-w-xl text-xs leading-6 text-charcoal/55">
              Company information is paraphrased from the official website.
              Aggregate portfolio figures are omitted where source pages differ.
            </p>
            <Link
              className="mt-9 inline-flex min-h-12 items-center gap-3 border-b border-navy/25 pb-2 text-[0.62rem] font-medium uppercase tracking-[0.25em] text-navy transition-colors duration-300 hover:border-gold hover:text-bronze focus-visible:outline-offset-4"
              href="#legacy"
            >
              Explore the legacy
              <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className={styles.heroEnter}>
            <RunwalLegacyImage />
          </div>
        </Container>
      </section>

      <section
        aria-labelledby="introduction-title"
        className="border-b border-navy/10 bg-white"
        id="section-runwal-group"
      >
        <Container className="grid gap-10 py-16 sm:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:py-28">
          <div className={styles.scrollReveal}>
            <p className="flex items-center gap-4 text-[0.62rem] font-medium uppercase tracking-[0.3em] text-navy/60">
              <span aria-hidden="true" className="h-px w-10 bg-gold" />
              The company
            </p>
            <h2
              className="mt-6 max-w-xl text-balance font-serif text-[clamp(2.6rem,5.5vw,4.8rem)] font-normal leading-[0.95] tracking-[-0.035em] text-navy"
              id="introduction-title"
            >
              Rooted in Mumbai. Looking forward.
            </h2>
          </div>
          <div className={`self-end ${styles.scrollReveal}`}>
            <p className="text-base leading-8 text-charcoal/75 sm:text-lg sm:leading-9">
              The official account traces the Runwal Group to Runwal Park in
              1978, founded by Subhash Runwal. It describes Runwal Enterprises
              as an independent venture within the Group, led by Subodh
              Subhash Runwal.
            </p>
            <p className="mt-6 text-base leading-8 text-charcoal/70 sm:text-lg sm:leading-9">
              Runwal Enterprises&apos; published portfolio spans residential,
              commercial and retail development, with projects represented in
              Mumbai and Pune.
            </p>
            <p className="mt-6 border-l border-gold pl-4 text-xs leading-6 text-charcoal/55">
              Aggregate portfolio figures are intentionally omitted because
              they differ across the reviewed captures.
            </p>
            <p className="mt-8 text-[0.6rem] font-medium uppercase tracking-[0.24em] text-bronze">
              Residential <span className="px-2 text-gold">/</span> Commercial{" "}
              <span className="px-2 text-gold">/</span> Retail
            </p>
          </div>
        </Container>
      </section>

      <PeopleSection
        description="Names, published titles and portraits are drawn from the official site. No biographies or additional responsibilities are inferred."
        id="section-board-of-directors"
        index="02"
        label="Governance"
        people={boardMembers}
        title="Board of Directors"
      />

      <PeopleSection
        description="The official site identifies these people as part of its leadership team. Published titles and official portraits are shown without added biographies."
        id="section-leadership-team"
        index="03"
        label="Leadership"
        people={leadershipMembers}
        title="Leadership Team"
      />

      <section
        aria-labelledby="legacy-title"
        className="scroll-mt-24 border-b border-navy/10 bg-navy text-ivory"
        id="legacy"
      >
        <Container className="py-16 sm:py-20 lg:py-28">
          <div className={styles.scrollReveal}>
            <p className="flex items-center gap-4 text-[0.62rem] font-medium uppercase tracking-[0.3em] text-gold">
              <span aria-hidden="true" className="h-px w-10 bg-gold" />
              A measured timeline
            </p>
            <h2
              className="mt-6 max-w-3xl text-balance font-serif text-[clamp(2.6rem,5.5vw,4.8rem)] font-normal leading-[0.95] tracking-[-0.035em]"
              id="legacy-title"
            >
              From a landmark beginning to a wider city story.
            </h2>
          </div>

          <ol className="mt-12 grid gap-8 md:mt-16 md:grid-cols-3 md:gap-6">
            {legacyMilestones.map((milestone) => (
              <li
                className={`border-t border-gold/45 pt-5 ${styles.scrollReveal}`}
                key={milestone.year}
              >
                <figure className="mb-6">
                  <div className="relative aspect-[4/3] overflow-hidden border border-ivory/15 bg-ivory/10">
                    <Image
                      alt={milestone.imageAlt}
                      className="object-cover"
                      fill
                      sizes="(min-width: 768px) 30vw, 100vw"
                      src={milestone.imageSrc}
                    />
                  </div>
                  <figcaption className="mt-2 text-[0.55rem] font-medium uppercase tracking-[0.18em] text-ivory/50">
                    {milestone.name} · official timeline image
                  </figcaption>
                </figure>
                <time
                  className="font-serif text-5xl leading-none tracking-[-0.03em] text-gold sm:text-6xl"
                  dateTime={milestone.year}
                >
                  {milestone.year}
                </time>
                <h3 className="mt-5 font-serif text-2xl leading-tight text-ivory">
                  {milestone.name}
                </h3>
                <p className="mt-3 max-w-sm text-sm leading-7 text-ivory/65">
                  {milestone.description}
                </p>
              </li>
            ))}
          </ol>
          <p className="mt-10 max-w-3xl text-xs leading-6 text-ivory/50">
            Dates and project associations follow the official site&apos;s
            published timeline. Development-area and total project figures are
            omitted because the reviewed source pages differ.
          </p>
        </Container>
      </section>

      <section
        aria-labelledby="philosophy-title"
        className="overflow-hidden border-b border-navy/10 bg-ivory"
        id="section-our-segment"
      >
        <Container className="relative py-20 sm:py-24 lg:py-32">
          <div
            aria-hidden="true"
            className="absolute -right-10 top-10 hidden font-serif text-[22rem] leading-none text-gold/[0.08] lg:block"
          >
            “
          </div>
          <div className={`relative max-w-5xl ${styles.scrollReveal}`}>
            <p className="flex items-center gap-4 text-[0.62rem] font-medium uppercase tracking-[0.3em] text-navy/60">
              <span aria-hidden="true" className="h-px w-10 bg-gold" />
              Our philosophy
            </p>
            <h2
              className="mt-7 font-serif text-[clamp(3rem,8vw,7rem)] font-normal leading-[0.9] tracking-[-0.04em] text-navy"
              id="philosophy-title"
            >
              Celebrating <span className="italic text-bronze">life.</span>
            </h2>
            <p className="mt-8 max-w-3xl font-serif text-[clamp(1.5rem,3vw,2.4rem)] leading-[1.25] text-navy/85">
              A place becomes meaningful through the lives and everyday moments
              it makes possible.
            </p>
            <p className="mt-6 max-w-2xl text-sm leading-7 text-charcoal/65 sm:text-base sm:leading-8">
              The published philosophy speaks to community, connection and
              belonging — places for people to live, work, grow and come
              together. This concept interprets that idea through an editorial
              focus on architecture and everyday life.
            </p>
          </div>
        </Container>
      </section>

      <section
        aria-labelledby="principles-title"
        className="border-b border-navy/10 bg-white"
      >
        <Container className="py-16 sm:py-20 lg:py-28">
          <div className={styles.scrollReveal}>
            <p className="flex items-center gap-4 text-[0.62rem] font-medium uppercase tracking-[0.3em] text-navy/60">
              <span aria-hidden="true" className="h-px w-10 bg-gold" />
              Vision · Mission · Values
            </p>
            <h2
              className="mt-6 max-w-3xl font-serif text-[clamp(2.6rem,5.5vw,4.8rem)] font-normal leading-[0.95] tracking-[-0.035em] text-navy"
              id="principles-title"
            >
              Principles that hold the work together.
            </h2>
          </div>

          <dl className="mt-10 border-t border-navy/15">
            <div className={`grid gap-3 border-b border-navy/15 py-7 sm:grid-cols-[0.45fr_1fr] sm:gap-8 sm:py-9 ${styles.scrollReveal}`}>
              <dt className="text-[0.62rem] font-medium uppercase tracking-[0.25em] text-bronze">
                Vision
              </dt>
              <dd className="max-w-3xl font-serif text-2xl leading-tight text-navy sm:text-3xl">
                Building communities through world-class developments.
              </dd>
            </div>
            <div className={`grid gap-3 border-b border-navy/15 py-7 sm:grid-cols-[0.45fr_1fr] sm:gap-8 sm:py-9 ${styles.scrollReveal}`}>
              <dt className="text-[0.62rem] font-medium uppercase tracking-[0.25em] text-bronze">
                Mission
              </dt>
              <dd className="max-w-3xl font-serif text-2xl leading-tight text-navy sm:text-3xl">
                Build sustainable, world-class communities through innovative
                real-estate solutions that inspire trust, excellence and
                lasting value.
              </dd>
            </div>
            <div className={`grid gap-3 py-7 sm:grid-cols-[0.45fr_1fr] sm:gap-8 sm:py-9 ${styles.scrollReveal}`}>
              <dt className="text-[0.62rem] font-medium uppercase tracking-[0.25em] text-bronze">
                Values
              </dt>
              <dd className="max-w-3xl text-base leading-8 text-charcoal/75 sm:text-lg">
                Customer centricity, quality, trust, commitment and innovation.
              </dd>
            </div>
          </dl>
        </Container>
      </section>

      <section
        aria-labelledby="recognition-title"
        className="border-b border-navy/10 bg-ivory"
        id="section-awards"
      >
        <Container className="grid gap-10 py-16 sm:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:py-28">
          <div className={styles.scrollReveal}>
            <p className="flex items-center gap-4 text-[0.62rem] font-medium uppercase tracking-[0.3em] text-navy/60">
              <span aria-hidden="true" className="h-px w-10 bg-gold" />
              Awards
            </p>
            <h2
              className="mt-6 max-w-xl font-serif text-[clamp(2.6rem,5.5vw,4.8rem)] font-normal leading-[0.95] tracking-[-0.035em] text-navy"
              id="recognition-title"
            >
              Awards and recognition.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-7 text-charcoal/65">
              These entries are the recognitions visible in the reviewed
              official-site captures. Other award claims are omitted.
            </p>
          </div>

          <ol className={`border-t border-navy/15 ${styles.scrollReveal}`}>
            {recognitions.map((recognition) => (
              <li
                className="grid gap-2 border-b border-navy/15 py-5 sm:grid-cols-[10rem_1fr] sm:gap-6 sm:py-6"
                key={recognition.id}
              >
                <span className="text-[0.62rem] font-medium uppercase tracking-[0.22em] text-bronze">
                  {recognition.year}
                </span>
                <div>
                  <h3 className="font-serif text-xl leading-tight text-navy sm:text-2xl">
                    {recognition.title}
                  </h3>
                  <p className="mt-2 text-sm text-charcoal/60">
                    {recognition.attribution}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section
        aria-labelledby="closing-title"
        className="bg-navy text-ivory"
      >
        <Container className="grid gap-8 py-16 sm:py-20 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-12 lg:py-24">
          <div className={styles.scrollReveal}>
            <p className="flex items-center gap-4 text-[0.62rem] font-medium uppercase tracking-[0.3em] text-gold">
              <span aria-hidden="true" className="h-px w-10 bg-gold" />
              The story continues
            </p>
            <h2
              className="mt-6 max-w-3xl font-serif text-[clamp(2.7rem,6vw,5.5rem)] font-normal leading-[0.94] tracking-[-0.035em]"
              id="closing-title"
            >
              Discover the places shaped by this story.
            </h2>
          </div>
          <div className="flex flex-col items-start gap-3 sm:flex-row lg:flex-col">
            <Link
              className="inline-flex min-h-12 items-center justify-center gap-3 border border-ivory bg-ivory px-5 text-[0.62rem] font-medium uppercase tracking-[0.22em] text-navy transition-colors duration-300 hover:border-gold hover:bg-gold"
              href="/projects"
            >
              Explore projects
              <ArrowRight className="size-4" />
            </Link>
            <Link
              className="inline-flex min-h-12 items-center justify-center gap-3 border border-ivory/25 px-5 text-[0.62rem] font-medium uppercase tracking-[0.22em] text-ivory transition-colors duration-300 hover:border-gold hover:text-gold"
              href={enquiryHref}
            >
              Contact
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
