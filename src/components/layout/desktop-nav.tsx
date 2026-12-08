"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";

import { cn } from "@/lib/cn";
import { ChevronDown } from "@/components/ui/icons";
import {
  allProjectsNavigationItem,
  aboutNavigationItem,
  aboutNavigationSections,
  isNavigationItemActive,
  primaryNavigation,
  projectCategories,
  projectCategoryHref,
} from "@/lib/site";

function PrimaryNavigationLink({
  href,
  label,
  active,
}: {
  href: string;
  label: string;
  active: boolean;
}) {
  return (
    <Link
      aria-current={active ? "page" : undefined}
      className={cn(
        "group relative inline-flex min-h-11 items-center py-2 text-[0.66rem] font-medium uppercase tracking-[0.24em] transition-colors duration-300 ease-editorial",
        active ? "text-navy" : "text-navy/70 hover:text-navy",
      )}
      href={href}
    >
      {label}
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-x-0 bottom-2 h-px origin-left scale-x-0 bg-gold transition-transform duration-300 ease-editorial group-hover:scale-x-100 group-focus-visible:scale-x-100",
          active && "scale-x-100",
        )}
      />
    </Link>
  );
}

export function DesktopNavigation() {
  const pathname = usePathname();
  const [projectsOpen, setProjectsOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const projectsButtonRef = useRef<HTMLButtonElement>(null);
  const projectsPanelRef = useRef<HTMLDivElement>(null);
  const projectsPanelId = useId();
  const aboutButtonRef = useRef<HTMLButtonElement>(null);
  const aboutPanelRef = useRef<HTMLDivElement>(null);
  const aboutPanelId = useId();

  useEffect(() => {
    if (!projectsOpen) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setProjectsOpen(false);
        projectsButtonRef.current?.focus();
      }
    }

    function handlePointerDown(event: PointerEvent) {
      const target = event.target as Node;

      if (
        projectsPanelRef.current?.contains(target) ||
        projectsButtonRef.current?.contains(target)
      ) {
        return;
      }

      setProjectsOpen(false);
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [projectsOpen]);

  useEffect(() => {
    if (!aboutOpen) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setAboutOpen(false);
        aboutButtonRef.current?.focus();
      }
    }

    function handlePointerDown(event: PointerEvent) {
      const target = event.target as Node;

      if (
        aboutPanelRef.current?.contains(target) ||
        aboutButtonRef.current?.contains(target)
      ) {
        return;
      }

      setAboutOpen(false);
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [aboutOpen]);

  return (
    <nav aria-label="Primary" className="hidden items-center lg:flex">
      <ul className="flex items-center gap-5 xl:gap-7">
        {primaryNavigation.map((item) => {
          const active = isNavigationItemActive(pathname, item.href);

          if (item.href === aboutNavigationItem.href) {
            return (
              <li className="relative flex items-center" key={item.href}>
                <PrimaryNavigationLink
                  active={active}
                  href={item.href}
                  label={item.label}
                />
                <button
                  ref={aboutButtonRef}
                  aria-controls={aboutPanelId}
                  aria-expanded={aboutOpen}
                  aria-haspopup="true"
                  aria-label={
                    aboutOpen ? "Close About sections" : "Open About sections"
                  }
                  className="grid size-11 shrink-0 place-items-center rounded-sm text-navy/70 transition-colors duration-300 ease-editorial hover:text-bronze focus-visible:text-bronze"
                  onClick={() => {
                    if (!aboutOpen) {
                      setProjectsOpen(false);
                    }
                    setAboutOpen((open) => !open);
                  }}
                  type="button"
                >
                  <ChevronDown
                    className={cn(
                      "size-3.5 transition-transform duration-300 ease-editorial",
                      aboutOpen && "rotate-180",
                    )}
                  />
                </button>
                <div
                  ref={aboutPanelRef}
                  aria-hidden={!aboutOpen}
                  className={cn(
                    "absolute left-0 top-full z-[60] mt-5 w-64 origin-top-left border border-navy/10 bg-white p-2 shadow-[0_24px_70px_-30px_rgba(23,38,56,0.35)] transition-[opacity,transform,visibility] duration-200 ease-editorial",
                    aboutOpen
                      ? "visible translate-y-0 opacity-100"
                      : "pointer-events-none invisible -translate-y-2 opacity-0",
                  )}
                  id={aboutPanelId}
                  inert={!aboutOpen}
                >
                  <p className="px-3 pb-2 pt-2 text-[0.58rem] font-medium uppercase tracking-[0.24em] text-bronze">
                    About Runwal
                  </p>
                  <ul className="border-t border-navy/10 pt-2">
                    {aboutNavigationSections.map((section) => (
                      <li key={section.id}>
                        <Link
                          className="flex min-h-11 items-center px-3 text-sm text-navy transition-colors duration-200 hover:bg-ivory hover:text-bronze focus-visible:bg-ivory focus-visible:text-bronze"
                          href={section.href}
                          onClick={() => setAboutOpen(false)}
                        >
                          {section.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          }

          if (item.href !== allProjectsNavigationItem.href) {
            return (
              <li key={item.href}>
                <PrimaryNavigationLink
                  active={active}
                  href={item.href}
                  label={item.label}
                />
              </li>
            );
          }

          return (
            <li className="relative flex items-center" key={item.href}>
              <PrimaryNavigationLink
                active={active}
                href={item.href}
                label={item.label}
              />
              <button
                ref={projectsButtonRef}
                aria-controls={projectsPanelId}
                aria-expanded={projectsOpen}
                aria-label={
                  projectsOpen
                    ? "Close project categories"
                    : "Open project categories"
                }
                className="grid size-11 shrink-0 place-items-center rounded-sm text-navy/70 transition-colors duration-300 ease-editorial hover:text-bronze focus-visible:text-bronze"
                onClick={() => {
                  if (!projectsOpen) {
                    setAboutOpen(false);
                  }
                  setProjectsOpen((open) => !open);
                }}
                type="button"
              >
                <ChevronDown
                  className={cn(
                    "size-3.5 transition-transform duration-300 ease-editorial",
                    projectsOpen && "rotate-180",
                  )}
                />
              </button>
              <div
                ref={projectsPanelRef}
                aria-hidden={!projectsOpen}
                className={cn(
                  "absolute left-0 top-full z-[60] mt-5 w-64 origin-top-left border border-navy/10 bg-white p-2 shadow-[0_24px_70px_-30px_rgba(23,38,56,0.35)] transition-[opacity,transform,visibility] duration-200 ease-editorial",
                  projectsOpen
                    ? "visible translate-y-0 opacity-100"
                    : "pointer-events-none invisible -translate-y-2 opacity-0",
                )}
                id={projectsPanelId}
                inert={!projectsOpen}
              >
                <p className="px-3 pb-2 pt-2 text-[0.58rem] font-medium uppercase tracking-[0.24em] text-bronze">
                  Browse the portfolio
                </p>
                <ul className="border-t border-navy/10 pt-2">
                  <li>
                    <Link
                      className="flex min-h-11 items-center px-3 text-sm text-navy transition-colors duration-200 hover:bg-ivory hover:text-bronze focus-visible:bg-ivory focus-visible:text-bronze"
                      href={allProjectsNavigationItem.href}
                      onClick={() => setProjectsOpen(false)}
                    >
                      {allProjectsNavigationItem.label}
                    </Link>
                  </li>
                  {projectCategories.map((category) => (
                    <li key={category.slug}>
                      <Link
                        className="flex min-h-11 items-center px-3 text-sm text-navy transition-colors duration-200 hover:bg-ivory hover:text-bronze focus-visible:bg-ivory focus-visible:text-bronze"
                        href={projectCategoryHref(category.slug)}
                        onClick={() => setProjectsOpen(false)}
                      >
                        {category.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
