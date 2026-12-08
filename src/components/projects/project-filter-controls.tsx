"use client";

import type { FormEvent } from "react";
import { useRouter } from "next/navigation";

import type {
  ProjectCategorySlug,
  ProjectConfiguration,
  ProjectStatus,
} from "@/lib/site";

type ProjectFilterControlsProps = {
  category: ProjectCategorySlug | "all";
  location: string | undefined;
  configuration: ProjectConfiguration | undefined;
  status: ProjectStatus | undefined;
  locations: string[];
  configurations: readonly ProjectConfiguration[];
  statuses: readonly { value: ProjectStatus; label: string }[];
  locationCount: number;
  configurationCount: number;
  projectCount: number;
};

const selectClassName =
  "mt-2 min-h-12 w-full border px-3 py-2 text-sm text-navy transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2";

export function ProjectFilterControls({
  category,
  location,
  configuration,
  status,
  locations,
  configurations,
  statuses,
  locationCount,
  configurationCount,
  projectCount,
}: ProjectFilterControlsProps) {
  const router = useRouter();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const searchParams = new URLSearchParams();

    for (const [name, value] of formData.entries()) {
      if (typeof value === "string" && value.length > 0) {
        searchParams.set(name, value);
      }
    }

    const query = searchParams.toString();
    router.push(query ? `/projects?${query}` : "/projects", {
      scroll: false,
    });
  }

  const locationIsActive = Boolean(location);
  const configurationIsActive = Boolean(configuration);
  const statusIsActive = Boolean(status);

  return (
    <form
      action="/projects"
      aria-label="Filter projects by location, configuration and construction status"
      className="mt-8 grid items-end gap-4 border-t border-navy/15 pt-6 sm:grid-cols-2 lg:grid-cols-[repeat(3,minmax(0,1fr))_auto]"
      method="get"
      onSubmit={handleSubmit}
    >
      {category !== "all" ? (
        <input name="category" type="hidden" value={category} />
      ) : null}

      <label className="block text-[0.58rem] font-medium uppercase tracking-[0.2em] text-bronze">
        Location
        <select
          className={`${selectClassName} ${
            locationIsActive
              ? "border-gold bg-white"
              : "border-navy/20 bg-white/70"
          }`}
          defaultValue={location ?? ""}
          name="location"
        >
          <option value="">All available locations</option>
          {locations.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </label>

      <label className="block text-[0.58rem] font-medium uppercase tracking-[0.2em] text-bronze lg:border-l lg:border-navy/10 lg:pl-4">
        Configuration
        <select
          aria-describedby="project-configuration-note"
          className={`${selectClassName} ${
            configurationIsActive
              ? "border-gold bg-white"
              : "border-navy/20 bg-white/70"
          }`}
          defaultValue={configuration ?? ""}
          name="configuration"
        >
          <option value="">All available configurations</option>
          {configurations.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </label>

      <label className="block text-[0.58rem] font-medium uppercase tracking-[0.2em] text-bronze lg:border-l lg:border-navy/10 lg:pl-4">
        Construction status
        <select
          className={`${selectClassName} ${
            statusIsActive
              ? "border-gold bg-white"
              : "border-navy/20 bg-white/70"
          }`}
          defaultValue={status ?? ""}
          name="status"
        >
          <option value="">All construction statuses</option>
          {statuses.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
      </label>

      <button
        className="inline-flex min-h-12 items-center justify-center border border-navy bg-navy px-5 text-[0.62rem] font-medium uppercase tracking-[0.2em] text-ivory transition-colors hover:border-gold hover:bg-gold hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
        type="submit"
      >
        Apply filters
      </button>

      <p
        className="text-xs leading-6 text-charcoal/55 sm:col-span-2 lg:col-span-4"
        id="project-configuration-note"
      >
        Source-backed details: location for {locationCount} of {projectCount}{" "}
        projects; configurations for {configurationCount}. Unverified details
        are not inferred.
      </p>
    </form>
  );
}
