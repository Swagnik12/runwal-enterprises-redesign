import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/ui/container";
import { ArrowRight } from "@/components/ui/icons";
import type { ProjectListingItem } from "@/lib/site";
import {
  projectCategories,
  projectCategoryHref,
  projectListings,
} from "@/lib/site";

const featuredProjectIds = [
  "runwal-garden-city-phases-1-2",
  "runwal-chestnut",
  "7-mahalaxmi",
];

const featuredProjects = featuredProjectIds.map((id) => {
  const project = projectListings.find((listing) => listing.id === id);

  if (!project) {
    throw new Error(`Featured homepage project "${id}" was not found.`);
  }

  return project;
});

function getCategoryTitle(project: ProjectListingItem) {
  const category = projectCategories.find(
    (item) => item.slug === project.category,
  );

  if (!category) {
    throw new Error(`Category for "${project.name}" was not found.`);
  }

  return category.title;
}

function getProjectHref(project: ProjectListingItem) {
  return project.id === "7-mahalaxmi"
    ? "/projects/7-mahalaxmi"
    : projectCategoryHref(project.category);
}

function getProjectImageAlt(project: ProjectListingItem) {
  if (project.id === "runwal-garden-city-phases-1-2") {
    return "Aerial view of completed residential towers and landscaped grounds at Runwal Garden City (Phase 1 & 2).";
  }

  if (project.id === "runwal-chestnut") {
    return "Runwal Chestnut residential tower and entrance in Mulund West.";
  }

  return project.imageAlt;
}

function getStatusLabel(project: ProjectListingItem) {
  return project.status === "ongoing" ? "Ongoing" : "Completed";
}

function getProjectActionLabel(project: ProjectListingItem) {
  return project.id === "7-mahalaxmi"
    ? "View 7 Mahalaxmi"
    : `Explore ${getCategoryTitle(project).toLowerCase()} portfolio`;
}

function ProjectMetadata({ project }: { project: ProjectListingItem }) {
  return (
    <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-[0.58rem] font-medium uppercase tracking-[0.18em] text-navy/60">
      {project.location && <span>{project.location}</span>}
      <span>{getStatusLabel(project)}</span>
    </div>
  );
}

function FeaturedProjectCard({
  project,
  isLead = false,
}: {
  project: ProjectListingItem;
  isLead?: boolean;
}) {
  const categoryTitle = getCategoryTitle(project);

  if (isLead) {
    return (
      <Link
        className="group relative isolate block aspect-[1.1] overflow-hidden bg-navy focus-visible:outline-offset-4 sm:aspect-[1.25] lg:aspect-auto lg:min-h-[41rem]"
        href={getProjectHref(project)}
      >
        <Image
          alt={getProjectImageAlt(project)}
          className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.025] group-focus-visible:scale-[1.025]"
          fill
          sizes="(min-width: 1280px) 55vw, (min-width: 1024px) 60vw, 100vw"
          src={project.imageSrc}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-t from-navy/95 via-navy/15 to-navy/5"
        />
        <p className="absolute left-6 top-6 text-[0.58rem] font-medium uppercase tracking-[0.24em] text-ivory/85 sm:left-8 sm:top-8">
          {categoryTitle} · Featured
        </p>
        <div className="absolute inset-x-0 bottom-0 p-6 text-ivory sm:p-8 lg:p-10">
          <h3 className="max-w-2xl text-balance font-serif text-[clamp(2.3rem,4.4vw,4.5rem)] leading-[0.96] tracking-[-0.025em]">
            {project.name}
          </h3>
          <ProjectMetadata project={project} />
          <span className="mt-6 inline-flex min-h-11 items-center gap-3 border-b border-ivory/45 pb-2 text-[0.58rem] font-medium uppercase tracking-[0.22em] text-ivory transition-colors group-hover:border-gold group-hover:text-gold group-focus-visible:border-gold group-focus-visible:text-gold">
            {getProjectActionLabel(project)}
            <ArrowRight className="size-4" />
          </span>
        </div>
      </Link>
    );
  }

  return (
    <Link
      className="group flex min-w-0 flex-col border border-navy/15 bg-white focus-visible:outline-offset-4"
      href={getProjectHref(project)}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-[#ebe6dc]">
        <Image
          alt={getProjectImageAlt(project)}
          className="object-contain transition-transform duration-700 ease-editorial group-hover:scale-[1.025] group-focus-visible:scale-[1.025]"
          fill
          sizes="(min-width: 1280px) 34vw, (min-width: 768px) 48vw, 100vw"
          src={project.imageSrc}
        />
        <p className="absolute left-4 top-4 bg-ivory/90 px-3 py-2 text-[0.52rem] font-medium uppercase tracking-[0.19em] text-navy">
          {categoryTitle}
        </p>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-serif text-2xl leading-tight tracking-[-0.015em] text-navy sm:text-[1.8rem]">
          {project.name}
        </h3>
        <ProjectMetadata project={project} />
        <span className="mt-5 inline-flex items-center gap-3 text-[0.56rem] font-medium uppercase tracking-[0.2em] text-bronze transition-colors group-hover:text-navy group-focus-visible:text-navy">
          {getProjectActionLabel(project)}
          <ArrowRight className="size-4" />
        </span>
      </div>
    </Link>
  );
}

export function FeaturedDevelopments() {
  const [leadProject, ...supportingProjects] = featuredProjects;

  if (!leadProject) {
    throw new Error("A lead homepage project must be selected.");
  }

  return (
    <section
      aria-labelledby="featured-title"
      className="border-b border-navy/10 bg-ivory"
    >
      <Container className="py-20 sm:py-24 lg:py-32">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="flex items-center gap-4 text-[0.62rem] font-medium uppercase tracking-[0.3em] text-navy/60">
              <span aria-hidden="true" className="h-px w-10 bg-gold" />
              Selected developments
            </p>
            <h2
              className="mt-7 text-balance font-serif text-[clamp(2.8rem,5.4vw,4.8rem)] font-normal leading-[0.94] tracking-[-0.03em] text-navy"
              id="featured-title"
            >
              Featured <span className="italic text-bronze">projects.</span>
            </h2>
          </div>
          <div className="max-w-xl lg:pb-1">
            <p className="text-[1.05rem] leading-8 text-charcoal/70 sm:text-lg sm:leading-9">
              A closer look at three residential developments in the Runwal
              portfolio.
            </p>
            <Link
              className="mt-4 inline-flex min-h-11 items-center gap-3 border-b border-navy/25 pb-2 text-[0.58rem] font-medium uppercase tracking-[0.22em] text-navy transition-colors duration-300 ease-editorial hover:border-gold hover:text-bronze"
              href="/projects"
            >
              View all projects
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>

        <div className="mt-12 grid items-stretch gap-5 lg:grid-cols-[1.2fr_0.8fr] lg:gap-6">
          <FeaturedProjectCard isLead project={leadProject} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1 lg:gap-6">
            {supportingProjects.map((project) => (
              <FeaturedProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
