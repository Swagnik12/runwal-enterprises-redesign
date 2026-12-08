import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";

import { Container } from "@/components/ui/container";
import { ProjectFilterControls } from "@/components/projects/project-filter-controls";
import {
  projectCategories,
  projectCategoryHref,
  projectConfigurationOptions,
  projectListings,
  projectStatusOptions,
  type ProjectConfiguration,
  type ProjectStatus,
  type ProjectCategorySlug,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Projects",
};

type CategoryFilter = "all" | ProjectCategorySlug;

type ProjectsSearchParams = {
  category?: string | string[];
  location?: string | string[];
  configuration?: string | string[];
  status?: string | string[];
};

type ProjectsPageProps = {
  searchParams: Promise<ProjectsSearchParams>;
};

type ActiveFilters = {
  category: CategoryFilter;
  location?: string;
  configuration?: ProjectConfiguration;
  status?: ProjectStatus;
};

function isProjectCategorySlug(value: string): value is ProjectCategorySlug {
  return projectCategories.some((category) => category.slug === value);
}

const projectLocations = Array.from(
  new Set(
    projectListings.flatMap((project) =>
      project.location ? [project.location] : [],
    ),
  ),
).sort((a, b) => a.localeCompare(b));

function getSingleFilterValue(value: string | string[] | undefined) {
  if (Array.isArray(value)) {
    redirect("/projects");
  }

  return value || undefined;
}

function isProjectConfiguration(
  value: string,
): value is ProjectConfiguration {
  return projectConfigurationOptions.some((configuration) => {
    return configuration === value;
  });
}

function isProjectStatus(value: string): value is ProjectStatus {
  return projectStatusOptions.some((status) => status.value === value);
}

function resolveProjectFilters(params: ProjectsSearchParams): ActiveFilters {
  const requestedCategory = getSingleFilterValue(params.category);
  const requestedLocation = getSingleFilterValue(params.location);
  const requestedConfiguration = getSingleFilterValue(params.configuration);
  const requestedStatus = getSingleFilterValue(params.status);

  let category: CategoryFilter = "all";
  if (requestedCategory && requestedCategory !== "all") {
    if (!isProjectCategorySlug(requestedCategory)) {
      redirect("/projects");
    }
    category = requestedCategory;
  }

  if (requestedLocation && !projectLocations.includes(requestedLocation)) {
    redirect("/projects");
  }

  let configuration: ProjectConfiguration | undefined;
  if (requestedConfiguration) {
    if (!isProjectConfiguration(requestedConfiguration)) {
      redirect("/projects");
    }
    configuration = requestedConfiguration;
  }

  let status: ProjectStatus | undefined;
  if (requestedStatus) {
    if (!isProjectStatus(requestedStatus)) {
      redirect("/projects");
    }
    status = requestedStatus;
  }

  return {
    category,
    location: requestedLocation,
    configuration,
    status,
  };
}

function matchesProjectFilters(
  project: (typeof projectListings)[number],
  filters: ActiveFilters,
) {
  return (
    (filters.category === "all" || project.category === filters.category) &&
    (!filters.location || project.location === filters.location) &&
    (!filters.configuration ||
      project.configurations?.includes(filters.configuration)) &&
    (!filters.status || project.status === filters.status)
  );
}

function getFilterHref(category: CategoryFilter, filters: ActiveFilters) {
  if (
    category !== "all" &&
    !filters.location &&
    !filters.configuration &&
    !filters.status
  ) {
    return projectCategoryHref(category);
  }

  const searchParams = new URLSearchParams();
  if (category !== "all") {
    searchParams.set("category", category);
  }
  if (filters.location) {
    searchParams.set("location", filters.location);
  }
  if (filters.configuration) {
    searchParams.set("configuration", filters.configuration);
  }
  if (filters.status) {
    searchParams.set("status", filters.status);
  }

  const query = searchParams.toString();
  return query ? `/projects?${query}` : "/projects";
}

export default function ProjectsPage({ searchParams }: ProjectsPageProps) {
  return (
    <Suspense fallback={<ProjectListingFallback />}>
      <ProjectsResults searchParams={searchParams} />
    </Suspense>
  );
}

function ProjectListingFallback() {
  return (
    <section
      aria-busy="true"
      aria-label="Loading project listings"
      className="relative isolate flex min-h-[680px] flex-col justify-end overflow-hidden bg-navy sm:min-h-[720px]"
    >
      <Image
        alt=""
        className="object-cover object-center"
        fill
        sizes="100vw"
        src="/images/runwal/runwal-greens.webp"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-navy/30 via-navy/45 to-navy/80"
      />
      <Container className="relative z-10 w-full py-10 sm:py-12">
        <h1 className="text-center font-serif text-[clamp(2.75rem,6.5vw,5.5rem)] leading-[0.94] tracking-[-0.035em] text-ivory">
          Our Real Estate Projects in Mumbai
        </h1>
        <div
          aria-hidden="true"
          className="mt-10 h-40 border border-ivory/40 bg-ivory/90 backdrop-blur-md"
        />
      </Container>
    </section>
  );
}

async function ProjectsResults({ searchParams }: ProjectsPageProps) {
  const filters = resolveProjectFilters(await searchParams);
  const visibleProjects = projectListings.filter((project) =>
    matchesProjectFilters(project, filters),
  );
  const hasActiveFilters =
    filters.category !== "all" ||
    Boolean(filters.location) ||
    Boolean(filters.configuration) ||
    Boolean(filters.status);
  const filterTabs = [
    { slug: "all" as const, title: "All" },
    ...projectCategories.map(({ slug, title }) => ({ slug, title })),
  ];
  const configurationCount = projectListings.filter(
    (project) => project.configurations && project.configurations.length > 0,
  ).length;
  const locationCount = projectListings.filter(
    (project) => project.location,
  ).length;
  const filterControlsKey = [
    filters.category,
    filters.location ?? "",
    filters.configuration ?? "",
    filters.status ?? "",
  ].join("|");

  return (
    <>
      <section
        aria-labelledby="projects-title"
        className="relative isolate flex min-h-[900px] flex-col overflow-hidden bg-navy sm:min-h-[820px] lg:min-h-[760px]"
      >
        <Image
          alt="Aerial photograph of Runwal Greens residential development."
          className="object-cover object-[50%_54%]"
          fill
          preload
          sizes="100vw"
          src="/images/runwal/runwal-greens.webp"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-navy/35 via-navy/45 to-navy/80"
        />
        <Container className="relative z-10 flex w-full flex-1 flex-col justify-between gap-10 py-10 sm:gap-12 sm:py-12 lg:py-14">
          <header className="mx-auto max-w-5xl pt-4 text-center sm:pt-8">
            <p className="flex items-center justify-center gap-4 text-[0.62rem] font-medium uppercase tracking-[0.3em] text-ivory/80">
              <span aria-hidden="true" className="h-px w-10 bg-gold" />
              Runwal Enterprises / Portfolio
              <span aria-hidden="true" className="h-px w-10 bg-gold" />
            </p>
            <h1
              className="mt-5 font-serif text-[clamp(2.75rem,6.5vw,5.5rem)] font-normal leading-[0.94] tracking-[-0.035em] text-ivory"
              id="projects-title"
            >
              Our Real Estate Projects
              <br className="hidden sm:block" /> in Mumbai
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-6 text-ivory/85 sm:text-base sm:leading-7">
              Explore residential, commercial and retail projects. Locations
              and configurations are shown only where supported by the
              available project records.
            </p>
            <p className="mt-3 text-[0.58rem] font-medium uppercase tracking-[0.18em] text-ivory/75">
              Featuring Runwal Greens · Residential portfolio
            </p>
          </header>

          <div className="w-full border border-ivory/55 bg-ivory/90 p-4 shadow-2xl backdrop-blur-md sm:p-6 lg:p-7">
            <nav aria-label="Filter projects by property type">
              <p className="mb-3 text-[0.58rem] font-medium uppercase tracking-[0.2em] text-bronze">
                Property type
              </p>
              <ul className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
                {filterTabs.map((filter) => {
                  const count =
                    filter.slug === "all"
                      ? projectListings.filter((project) =>
                          matchesProjectFilters(project, {
                            ...filters,
                            category: "all",
                          }),
                        ).length
                      : projectListings.filter((project) =>
                          matchesProjectFilters(project, {
                            ...filters,
                            category: filter.slug,
                          }),
                        ).length;
                  const isActive = filters.category === filter.slug;

                  return (
                    <li key={filter.slug}>
                      <Link
                        aria-current={isActive ? "page" : undefined}
                        className={`inline-flex min-h-12 items-center justify-center gap-2 border px-3 text-sm transition-colors duration-300 ease-editorial sm:px-5 ${
                          isActive
                            ? "border-navy bg-navy text-ivory"
                            : "border-navy/20 bg-white/70 text-navy hover:border-gold hover:bg-white"
                        } focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2`}
                        href={getFilterHref(filter.slug, filters)}
                        scroll={false}
                      >
                        <span>{filter.title}</span>
                        <span
                          aria-label={`${count} projects`}
                          className={
                            isActive ? "text-ivory/70" : "text-navy/50"
                          }
                        >
                          {count}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <ProjectFilterControls
              category={filters.category}
              configuration={filters.configuration}
              configurationCount={configurationCount}
              configurations={projectConfigurationOptions}
              key={filterControlsKey}
              location={filters.location}
              locationCount={locationCount}
              locations={projectLocations}
              projectCount={projectListings.length}
              status={filters.status}
              statuses={projectStatusOptions}
            />

            <div className="mt-5 flex min-h-11 flex-wrap items-center justify-between gap-3">
              <p
                aria-live="polite"
                className="text-sm text-charcoal/65"
                role="status"
              >
                Showing {visibleProjects.length}{" "}
                {visibleProjects.length === 1 ? "project" : "projects"}
                {filters.category !== "all" &&
                  ` in ${
                    projectCategories.find(
                      (item) => item.slug === filters.category,
                    )?.title
                  }`}
              </p>
              {hasActiveFilters ? (
                <Link
                  className="inline-flex min-h-11 items-center text-sm font-medium text-bronze underline decoration-gold/60 underline-offset-4 transition-colors hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
                  href="/projects"
                  scroll={false}
                >
                  Clear filters
                </Link>
              ) : null}
            </div>
          </div>
        </Container>
      </section>

      <section
        aria-label="Project listings"
        className="bg-ivory"
      >
        <Container className="py-10 sm:py-14 lg:py-16">
          <p className="mb-6 max-w-2xl text-xs leading-6 text-charcoal/55">
            Only source-supported project details are shown. Missing locations
            and configurations are left out rather than inferred.
          </p>
          {visibleProjects.length > 0 ? (
            <ul className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
              {visibleProjects.map((project) => {
                const categoryTitle =
                  projectCategories.find(
                    (category) => category.slug === project.category,
                  )?.title ?? project.category;

                return (
                  <li key={project.id}>
                    <article className="h-full overflow-hidden border border-navy/10 bg-white">
                      <div className="relative aspect-[4/3] overflow-hidden bg-ivory">
                        <Image
                          alt={project.imageAlt}
                          className={
                            project.imageFit === "contain"
                              ? "object-contain"
                              : "object-cover"
                          }
                          fill
                          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                          src={project.imageSrc}
                        />
                        {project.imageNote ? (
                          <span
                            aria-hidden="true"
                            className="absolute inset-x-3 bottom-3 border border-navy/10 bg-ivory/95 px-3 py-2 text-center text-[0.5rem] font-medium uppercase tracking-[0.12em] text-navy sm:text-[0.55rem]"
                          >
                            {project.imageNote}
                          </span>
                        ) : null}
                        <span className="absolute left-4 top-4 border border-navy/10 bg-ivory/90 px-3 py-2 text-[0.58rem] font-medium uppercase tracking-[0.2em] text-navy">
                          {categoryTitle}
                        </span>
                        <span className="absolute right-4 top-4 border border-navy/10 bg-navy px-3 py-2 text-[0.58rem] font-medium uppercase tracking-[0.2em] text-ivory">
                          {project.status === "ongoing"
                            ? "Ongoing"
                            : "Completed"}
                        </span>
                      </div>
                      <div className="min-h-32 p-5 sm:p-6">
                        <h2 className="font-serif text-[1.75rem] leading-tight tracking-[-0.02em] text-navy">
                          {project.id === "7-mahalaxmi" ? (
                            <Link
                              aria-label="View 7 Mahalaxmi project details"
                              className="inline-flex min-h-11 items-center gap-2 transition-colors hover:text-bronze"
                              href="/projects/7-mahalaxmi"
                            >
                              {project.name}
                              <span aria-hidden="true" className="text-sm">
                                ↗
                              </span>
                            </Link>
                          ) : (
                            project.name
                          )}
                        </h2>
                        {project.location ? (
                          <p className="mt-3 flex items-center gap-2 text-sm text-charcoal/65">
                            <span
                              aria-hidden="true"
                              className="h-px w-5 bg-gold"
                            />
                            {project.location}
                          </p>
                        ) : null}
                        {project.configurations ? (
                          <p className="mt-3 text-sm text-charcoal/65">
                            <span className="mr-2 text-[0.58rem] font-medium uppercase tracking-[0.16em] text-bronze">
                              Configuration
                            </span>
                            {project.configurations.join(" · ")}
                          </p>
                        ) : null}
                      </div>
                    </article>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="border border-navy/10 bg-white p-8 sm:p-10">
              <h2 className="font-serif text-2xl leading-tight text-navy">
                No projects match these filters.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-7 text-charcoal/65">
                Try removing a filter, or clear them to browse the full
                portfolio.
              </p>
              {hasActiveFilters ? (
                <Link
                  className="mt-5 inline-flex min-h-11 items-center text-sm font-medium text-bronze underline decoration-gold/60 underline-offset-4 transition-colors hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
                  href="/projects"
                  scroll={false}
                >
                  Clear all filters
                </Link>
              ) : null}
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
