import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/ui/container";
import { ArrowRight } from "@/components/ui/icons";

export function ClosingEnquiry() {
  return (
    <section
      aria-labelledby="closing-enquiry-title"
      className="border-b border-ivory/15 bg-navy text-ivory"
    >
      <Container className="grid items-center gap-10 py-16 sm:gap-12 sm:py-24 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20 lg:py-28">
        <div>
          <p className="flex items-center gap-4 text-[0.62rem] font-medium uppercase tracking-[0.3em] text-ivory/65">
            <span aria-hidden="true" className="h-px w-10 bg-gold" />
            Enquiries
          </p>
          <h2
            className="mt-7 max-w-xl text-balance font-serif text-[clamp(2.8rem,5.4vw,4.8rem)] font-normal leading-[0.94] tracking-[-0.03em] text-ivory"
            id="closing-enquiry-title"
          >
            Begin with a <span className="italic text-gold">conversation.</span>
          </h2>
          <p className="mt-6 max-w-lg text-base leading-7 text-ivory/70 sm:text-lg sm:leading-8">
            Explore the developments, or get in touch with your enquiry.
          </p>
          <Link
            className="mt-8 inline-flex min-h-12 items-center gap-3 border border-gold/65 px-5 text-[0.58rem] font-medium uppercase tracking-[0.22em] text-ivory transition-colors duration-300 ease-editorial hover:bg-gold hover:text-navy"
            href="/contact"
          >
            Contact / Enquiry
            <ArrowRight className="size-4" />
          </Link>
        </div>

        <figure className="relative aspect-[4/3] overflow-hidden bg-[#e8dfd1]">
          <Image
            alt="Actual 7 Mahalaxmi residence interior, showing a dining table and lounge area."
            className="object-cover"
            fill
            sizes="(min-width: 1024px) 56vw, 100vw"
            src="/images/runwal/7-mahalaxmi-interior-2.webp"
          />
          <figcaption className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 bg-navy/85 px-5 py-4 text-[0.55rem] font-medium uppercase tracking-[0.2em] text-ivory sm:px-7">
            <span>7 Mahalaxmi · Residence interior</span>
            <span className="text-gold">Actual photo</span>
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}
