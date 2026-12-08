import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/ui/container";
import type { ProjectCategory, ProjectCategorySlug } from "@/lib/site";
import {
  projectCategories,
  projectCategoryHref,
  projectListings,
} from "@/lib/site";

const featuredProjectIds: Record<ProjectCategorySlug, string> = {
  residential: "runwal-greens",
  commercial: "runwal-bkc",
  retail: "r-galleria-mulund",
};

const featuredImageAlt: Record<ProjectCategorySlug, string> = {
  residential:
    "Aerial view of Runwal Greens residential towers, landscaped grounds and pool.",
  commercial:
    "Runwal BKC glazed commercial building frontage and entrance signage.",
  retail:
    "Night view of R Galleria in Mulund, with illuminated storefronts and plaza.",
};

function CategoryCard({ category }: { category: ProjectCategory }) {
  const featuredProject = projectListings.find(
    (project) => project.id === featuredProjectIds[category.slug],
  );

  if (!featuredProject) {
    throw new Error(`No featured project image found for ${category.title}.`);
  }

  return (
    <Link
      className="group min-w-0 focus-visible:outline-offset-4"
      href={projectCategoryHref(category.slug)}
      id={`portfolio-${category.slug}`}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-navy">
        <Image
          alt={featuredImageAlt[category.slug]}
          className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.035] group-focus-visible:scale-[1.035]"
          fill
          sizes="(min-width: 1280px) 29vw, (min-width: 768px) 31vw, 100vw"
          src={featuredProject.imageSrc}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-t from-navy/90 via-navy/15 to-navy/5"
        />
        <p className="absolute left-5 top-5 text-[0.58rem] font-medium uppercase tracking-[0.24em] text-ivory/85 sm:left-7 sm:top-7">
          {category.index} / Portfolio
        </p>
        <div className="absolute inset-x-0 bottom-0 p-5 text-ivory sm:p-7">
          <h3 className="font-serif text-[clamp(2.4rem,4vw,3.8rem)] leading-none tracking-[-0.02em]">
            {category.title}
          </h3>
          <p className="mt-3 max-w-sm text-sm leading-6 text-ivory/80">
            {category.description}
          </p>
        </div>
      </div>

      <div className="border-x border-b border-ivory/20 px-5 py-5 sm:px-7">
        <p className="text-[0.55rem] font-medium uppercase tracking-[0.22em] text-gold">
          Featured development
        </p>
        <p className="mt-2 font-serif text-xl leading-tight text-ivory">
          {featuredProject.name}
        </p>
        <ul className="mt-5 flex flex-wrap gap-x-3 gap-y-2 border-t border-ivory/15 pt-4 text-[0.55rem] font-medium uppercase tracking-[0.16em] text-ivory/55">
          {category.examples
            .filter((example) => example !== featuredProject.name)
            .map((example) => (
            <li
              className="after:ml-3 after:text-gold last:after:hidden"
              key={example}
            >
              {example}
            </li>
            ))}
        </ul>
      </div>
    </Link>
  );
}

export function PortfolioPreview() {
  return (
    <section
      aria-labelledby="portfolio-title"
      className="scroll-mt-24 border-b border-ivory/15 bg-navy"
      id="portfolio"
    >
      <Container className="py-20 sm:py-24 lg:py-32">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end lg:gap-20">
          <div>
            <p className="flex items-center gap-4 text-[0.62rem] font-medium uppercase tracking-[0.3em] text-ivory/65">
              <span aria-hidden="true" className="h-px w-10 bg-gold" />
              Explore our portfolio
            </p>
            <h2
              className="mt-7 max-w-lg text-balance font-serif text-[clamp(2.8rem,5.4vw,4.8rem)] font-normal leading-[0.94] tracking-[-0.03em] text-ivory"
              id="portfolio-title"
            >
              A portfolio in <span className="italic text-gold">three</span>{" "}
              parts.
            </h2>
          </div>
          <p className="max-w-xl text-[1.05rem] leading-8 text-ivory/70 sm:text-lg sm:leading-9 lg:justify-self-end">
            Explore Runwal&apos;s residential, commercial and retail
            developments.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3 lg:mt-16">
          {projectCategories.map((category) => (
            <CategoryCard category={category} key={category.index} />
          ))}
        </div>
      </Container>
    </section>
  );
}
