import Link from "next/link";

import { ArchitecturalStudy } from "@/components/home/architectural-study";
import { Container } from "@/components/ui/container";
import { ArrowRight } from "@/components/ui/icons";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative overflow-hidden border-b border-navy/10"
    >
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-1/2 hidden w-px bg-navy/[0.07] lg:block"
      />

      <Container className="relative grid min-h-[calc(100svh-4.5rem)] items-center gap-14 py-14 sm:py-20 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-24">
        <div className="max-w-3xl">
          <p className="flex items-center gap-4 text-[0.62rem] font-medium uppercase tracking-[0.3em] text-navy/70">
            <span aria-hidden="true" className="h-px w-10 bg-gold" />
            Runwal Enterprises · Mumbai
          </p>

          <h1
            className="mt-8 text-balance font-serif text-[clamp(3.4rem,9.2vw,8rem)] font-normal leading-[0.88] tracking-[-0.035em] text-navy"
            id="hero-title"
          >
            A legacy of{" "}
            <span className="italic text-bronze">considered</span> spaces.
          </h1>

          <p className="mt-8 max-w-xl text-[0.98rem] leading-8 text-charcoal/80 sm:text-lg">
            Runwal Enterprises is an independent venture within the Runwal
            Group, whose published history begins with Runwal Park in 1978.
            Its portfolio spans residential, commercial and retail development.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              className="inline-flex min-h-12 items-center justify-center gap-3 border border-navy bg-navy px-6 text-[0.64rem] font-medium uppercase tracking-[0.24em] text-ivory transition-colors duration-300 ease-editorial hover:border-gold hover:bg-gold hover:text-navy"
              href="/projects"
            >
              Explore the portfolio
              <ArrowRight className="size-4" />
            </Link>
            <Link
              className="inline-flex min-h-12 items-center justify-center border border-navy/20 px-6 text-[0.64rem] font-medium uppercase tracking-[0.24em] text-navy/75 transition-colors duration-300 ease-editorial hover:border-gold hover:text-navy"
              href="/#about"
            >
              Our approach
            </Link>
          </div>

          <p className="mt-14 flex items-center gap-4 text-[0.58rem] font-medium uppercase tracking-[0.3em] text-navy/45">
            <span aria-hidden="true" className="h-10 w-px bg-navy/20" />
            Scroll to explore
          </p>
        </div>

        <div className="mx-auto w-full max-w-[34rem] lg:mr-0">
          <ArchitecturalStudy />
        </div>
      </Container>
    </section>
  );
}
