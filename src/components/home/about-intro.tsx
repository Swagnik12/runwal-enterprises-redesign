import { Container } from "@/components/ui/container";

const principles = [
  {
    index: "01",
    title: "Editorial clarity",
    description:
      "Space, type and image arranged with restraint so the architecture leads.",
  },
  {
    index: "02",
    title: "Material warmth",
    description:
      "Ivory, navy and champagne gold used as a quiet, enduring palette.",
  },
  {
    index: "03",
    title: "Room to breathe",
    description:
      "Generous margins and measured motion instead of noise and clutter.",
  },
];

export function AboutIntro() {
  return (
    <section
      aria-labelledby="about-title"
      className="scroll-mt-24 border-b border-navy/10"
      id="about"
    >
      <Container className="grid gap-12 py-20 sm:py-24 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:py-32">
        <div>
          <p className="flex items-center gap-4 text-[0.62rem] font-medium uppercase tracking-[0.3em] text-navy/60">
            <span aria-hidden="true" className="h-px w-10 bg-gold" />
            Our approach
          </p>
          <h2
            className="mt-7 text-balance font-serif text-[clamp(2.8rem,5.4vw,4.8rem)] font-normal leading-[0.94] tracking-[-0.03em] text-navy"
            id="about-title"
          >
            A legacy, <span className="italic text-bronze">re-read.</span>
          </h2>
        </div>

        <div>
          <p className="max-w-2xl text-[1.05rem] leading-8 text-charcoal/80 sm:text-lg sm:leading-9">
            The Runwal story began in 1978 with Runwal Park in Mumbai. This
            concept study revisits that legacy through an editorial lens —
            quieter typography, warmer materials and room for the architecture
            to speak.
          </p>
          <p className="mt-6 max-w-2xl text-[1.05rem] leading-8 text-charcoal/70 sm:text-lg sm:leading-9">
            Across residential, commercial and retail, the aim is a single,
            considered experience: one that feels as enduring as the spaces it
            presents.
          </p>

          <dl className="mt-12 border-t border-navy/15">
            {principles.map((principle) => (
              <div
                className="grid grid-cols-[2.75rem_1fr] gap-x-4 border-b border-navy/15 py-5"
                key={principle.index}
              >
                <dt className="col-span-2 grid grid-cols-subgrid">
                  <span className="pt-1 text-[0.6rem] font-medium tracking-[0.24em] text-bronze">
                    {principle.index}
                  </span>
                  <span className="font-serif text-xl leading-none text-navy">
                    {principle.title}
                  </span>
                </dt>
                <dd className="col-start-2 mt-2 max-w-xl text-sm leading-7 text-charcoal/65">
                  {principle.description}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}
