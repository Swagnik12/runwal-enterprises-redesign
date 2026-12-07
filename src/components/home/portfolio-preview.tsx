import { Container } from "@/components/ui/container";
import type { ProjectCategory } from "@/lib/site";
import { projectCategories } from "@/lib/site";

function CategoryPlate({ index }: { index: string }) {
  return (
    <div className="relative aspect-[4/5] overflow-hidden border-b border-navy/15 bg-ivory">
      <div
        aria-hidden="true"
        className="absolute inset-5 border border-navy/10 transition-colors duration-500 ease-editorial group-hover:border-gold/50 group-focus-within:border-gold/50 sm:inset-6"
      />
      <span
        aria-hidden="true"
        className="absolute bottom-4 right-5 font-serif text-[7.5rem] leading-none tracking-[-0.05em] text-navy/[0.06] transition-colors duration-500 ease-editorial group-hover:text-gold/20 group-focus-within:text-gold/20 sm:text-[9rem]"
      >
        {index}
      </span>

      <svg
        aria-hidden="true"
        className="absolute inset-0 size-full p-10 transition-transform duration-700 ease-editorial group-hover:scale-[1.035] group-focus-within:scale-[1.035] sm:p-12"
        fill="none"
        preserveAspectRatio="xMidYMid meet"
        viewBox="0 0 320 400"
        xmlns="http://www.w3.org/2000/svg"
      >
        {index === "01" ? (
          <g stroke="#172638" strokeOpacity="0.38" strokeWidth="1">
            <path d="M64 330V128h46v202M110 330V96h58v234M168 330V168h38v162M206 330V212h44v118" />
            <path d="M64 128h46M110 96h58M168 168h38M206 212h44" />
            <path d="M86 128v202M139 96v234M187 168v162M228 212v118" />
            <path d="M64 330h186" />
            <path stroke="#C3A267" d="M64 64h122" />
          </g>
        ) : null}

        {index === "02" ? (
          <g stroke="#172638" strokeOpacity="0.38" strokeWidth="1">
            <path d="M56 330V92h208v238M56 92h208" />
            <path d="M56 152h208M56 212h208M56 272h208" />
            <path d="M108 92v238M160 92v238M212 92v238" />
            <path stroke="#C3A267" d="M56 64h140" />
          </g>
        ) : null}

        {index === "03" ? (
          <g stroke="#172638" strokeOpacity="0.38" strokeWidth="1">
            <circle cx="160" cy="196" r="96" />
            <circle cx="160" cy="196" r="58" />
            <path d="M64 196h192M160 100v192" />
            <path d="M56 330h208" />
            <path stroke="#C3A267" d="M64 64h122" />
          </g>
        ) : null}

        <g fill="#C3A267">
          <rect height="5" width="5" x="64" y="62" />
          <rect height="5" width="5" x="240" y="354" />
        </g>
      </svg>
    </div>
  );
}

function CategoryCard({ category }: { category: ProjectCategory }) {
  return (
    <article
      className="group flex scroll-mt-24 flex-col bg-white transition-colors duration-500 ease-editorial hover:bg-ivory focus-within:bg-ivory"
      id={`portfolio-${category.slug}`}
    >
      <CategoryPlate index={category.index} />

      <div className="flex flex-1 flex-col p-6 sm:p-7 lg:p-8">
        <p className="text-[0.58rem] font-medium uppercase tracking-[0.28em] text-bronze">
          {category.index} / Portfolio
        </p>
        <h3 className="mt-4 font-serif text-[1.9rem] leading-none tracking-[-0.02em] text-navy">
          {category.title}
        </h3>
        <p className="mt-4 text-sm leading-7 text-charcoal/65">
          {category.description}
        </p>

        <ul className="mt-auto flex flex-wrap gap-x-3 gap-y-1 pt-6 text-[0.58rem] font-medium uppercase tracking-[0.18em] text-navy/45 transition-colors duration-500 ease-editorial group-hover:text-navy/70 group-focus-within:text-navy/70">
          {category.examples.map((example) => (
            <li
              className="after:ml-3 after:text-gold last:after:hidden"
              key={example}
            >
              {example}
            </li>
          ))}
        </ul>
        <span
          aria-hidden="true"
          className="mt-6 h-px w-8 origin-left bg-gold/70 transition-transform duration-500 ease-editorial group-hover:scale-x-150 group-focus-within:scale-x-150"
        />
      </div>
    </article>
  );
}

export function PortfolioPreview() {
  return (
    <section
      aria-labelledby="portfolio-title"
      className="scroll-mt-24 border-b border-navy/10 bg-white"
      id="portfolio"
    >
      <Container className="py-20 sm:py-24 lg:py-32">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end lg:gap-20">
          <div>
            <p className="flex items-center gap-4 text-[0.62rem] font-medium uppercase tracking-[0.3em] text-navy/60">
              <span aria-hidden="true" className="h-px w-10 bg-gold" />
              Portfolio
            </p>
            <h2
              className="mt-7 max-w-lg text-balance font-serif text-[clamp(2.8rem,5.4vw,4.8rem)] font-normal leading-[0.94] tracking-[-0.03em] text-navy"
              id="portfolio-title"
            >
              A portfolio in <span className="italic text-bronze">three</span>{" "}
              parts.
            </h2>
          </div>
          <p className="max-w-xl text-[1.05rem] leading-8 text-charcoal/70 sm:text-lg sm:leading-9 lg:justify-self-end">
            Residential, commercial and retail work presented as distinct
            worlds — each with its own rhythm, material language and sense of
            place.
          </p>
        </div>

        <div className="mt-14 grid gap-px border border-navy/15 bg-navy/15 md:grid-cols-3">
          {projectCategories.map((category) => (
            <CategoryCard category={category} key={category.index} />
          ))}
        </div>
      </Container>
    </section>
  );
}
