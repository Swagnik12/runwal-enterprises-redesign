import Image from "next/image";
import Link from "next/link";

import { ArrowRight } from "@/components/ui/icons";
import { Container } from "@/components/ui/container";

const principles = [
  {
    index: "01",
    title: "A beginning in 1978",
    description:
      "The Runwal Group's published history begins with Runwal Park in Mumbai.",
  },
  {
    index: "02",
    title: "Residential, commercial, retail",
    description:
      "These are the three areas represented across the published portfolio.",
  },
  {
    index: "03",
    title: "Life at the centre",
    description:
      "The stated philosophy speaks to living, working, connecting and belonging.",
  },
];

export function AboutIntro() {
  return (
    <section
      aria-labelledby="about-title"
      className="scroll-mt-24 border-b border-navy/10 bg-ivory"
      id="about"
    >
      <Container className="grid items-center gap-10 py-16 sm:gap-12 sm:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20 lg:py-32">
        <figure className="relative isolate flex min-h-[22rem] items-center justify-center overflow-hidden border border-navy/10 bg-[#e8dfd1] sm:min-h-[28rem] lg:min-h-[34rem]">
          <Image
            alt="Archival image shown alongside the Runwal Group's published history."
            className="object-contain p-5 sm:p-8"
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            src="/images/runwal/runwal-park-1978.webp"
          />
          <div
            aria-hidden="true"
            className="absolute inset-4 border border-navy/15 sm:inset-6"
          />
          <figcaption className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 bg-ivory/95 px-5 py-4 text-[0.55rem] font-medium uppercase tracking-[0.2em] text-navy/65 sm:px-7">
            <span>Published timeline</span>
            <span>1978 · Runwal Group</span>
          </figcaption>
        </figure>

        <div>
          <p className="flex items-center gap-4 text-[0.62rem] font-medium uppercase tracking-[0.3em] text-navy/60">
            <span aria-hidden="true" className="h-px w-10 bg-gold" />
            Runwal legacy
          </p>
          <h2
            className="mt-7 text-balance font-serif text-[clamp(2.8rem,5.4vw,4.8rem)] font-normal leading-[0.94] tracking-[-0.03em] text-navy"
            id="about-title"
          >
            A legacy, <span className="italic text-bronze">re-read.</span>
          </h2>
          <p className="mt-7 max-w-2xl text-[1.05rem] leading-8 text-charcoal/80 sm:text-lg sm:leading-9">
            The Runwal Group&apos;s published history begins with Runwal Park
            in Mumbai in 1978. Runwal Enterprises later emerged as an
            independent venture within the Group.
          </p>
          <p className="mt-5 max-w-2xl text-[1.05rem] leading-8 text-charcoal/70 sm:text-lg sm:leading-9">
            Its portfolio spans residential, commercial and retail
            development. The published philosophy centers on places that help
            people live, work, connect and belong.
          </p>

          <dl className="mt-9 border-t border-navy/15">
            {principles.map((principle) => (
              <div
                className="grid grid-cols-[2.4rem_1fr] gap-x-4 border-b border-navy/15 py-4"
                key={principle.index}
              >
                <dt className="col-span-2 grid grid-cols-subgrid">
                  <span className="pt-1 text-[0.58rem] font-medium tracking-[0.24em] text-bronze">
                    {principle.index}
                  </span>
                  <span className="font-serif text-lg leading-tight text-navy sm:text-xl">
                    {principle.title}
                  </span>
                </dt>
                <dd className="col-start-2 mt-1.5 max-w-xl text-sm leading-6 text-charcoal/65">
                  {principle.description}
                </dd>
              </div>
            ))}
          </dl>

          <Link
            className="mt-8 inline-flex min-h-12 items-center gap-3 border-b border-navy/30 pb-2 text-[0.62rem] font-medium uppercase tracking-[0.24em] text-navy transition-colors duration-300 ease-editorial hover:border-gold hover:text-bronze"
            href="/about"
          >
            About &amp; Legacy
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
