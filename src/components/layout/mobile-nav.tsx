"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";

import { ChevronDown } from "@/components/ui/icons";
import { cn } from "@/lib/cn";
import {
  allProjectsNavigationItem,
  aboutNavigationItem,
  aboutNavigationSections,
  enquiryHref,
  isNavigationItemActive,
  primaryNavigation,
  projectCategories,
  projectCategoryHref,
} from "@/lib/site";

export function MobileNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [projectsExpanded, setProjectsExpanded] = useState(false);
  const [aboutExpanded, setAboutExpanded] = useState(false);
  const panelId = useId();
  const projectsPanelId = useId();
  const aboutPanelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const closeMenu = useCallback(() => {
    setOpen(false);
    setProjectsExpanded(false);
    setAboutExpanded(false);
  }, []);

  useEffect(() => {
    if (!open) {
      return;
    }

    const desktopQuery = window.matchMedia("(min-width: 64rem)");

    if (desktopQuery.matches) {
      const frameId = window.requestAnimationFrame(closeMenu);

      return () => window.cancelAnimationFrame(frameId);
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        closeMenu();
        buttonRef.current?.focus();
      }
    }

    function handlePointerDown(event: PointerEvent) {
      const target = event.target as Node;

      if (
        panelRef.current?.contains(target) ||
        buttonRef.current?.contains(target)
      ) {
        return;
      }

      closeMenu();
    }

    function handleDesktopBreakpoint(event: MediaQueryListEvent) {
      if (event.matches) {
        document.body.style.overflow = previousOverflow;
        closeMenu();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    desktopQuery.addEventListener("change", handleDesktopBreakpoint);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
      desktopQuery.removeEventListener("change", handleDesktopBreakpoint);
    };
  }, [closeMenu, open]);

  return (
    <div className="relative lg:hidden">
      <button
        ref={buttonRef}
        aria-controls={panelId}
        aria-expanded={open}
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        className="relative grid size-11 place-items-center border border-navy/15 text-navy transition-colors duration-300 ease-editorial hover:border-gold hover:text-bronze"
        onClick={() => {
          if (open) {
            closeMenu();
          } else {
            setOpen(true);
          }
        }}
        type="button"
      >
        <span
          aria-hidden="true"
          className={cn(
            "absolute h-px w-5 bg-current transition-transform duration-300 ease-editorial",
            open ? "rotate-45" : "-translate-y-1.5",
          )}
        />
        <span
          aria-hidden="true"
          className={cn(
            "absolute h-px w-5 bg-current transition-transform duration-300 ease-editorial",
            open ? "-rotate-45" : "translate-y-1.5",
          )}
        />
      </button>

      <div
        ref={panelRef}
        aria-hidden={!open}
        inert={!open}
        className={cn(
          "absolute right-0 top-[calc(100%+0.75rem)] z-50 max-h-[calc(100svh-6rem)] w-[min(88vw,22rem)] overflow-y-auto border border-navy/10 bg-ivory p-5 shadow-[0_24px_80px_-24px_rgba(23,38,56,0.35)] transition duration-300 ease-editorial",
          open
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-2 opacity-0",
        )}
        id={panelId}
      >
        <nav aria-label="Primary mobile">
          <ul className="divide-y divide-navy/10 border-y border-navy/10">
            {primaryNavigation.map((item) => {
              const active = isNavigationItemActive(pathname, item.href);

              if (item.href === aboutNavigationItem.href) {
                return (
                  <li key={item.href}>
                    <div className="flex min-h-14 items-center gap-2">
                      <Link
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex min-h-14 flex-1 items-center justify-between gap-4 text-[0.68rem] font-medium uppercase tracking-[0.2em] transition-colors duration-300 ease-editorial hover:text-navy",
                          active ? "text-navy" : "text-navy/75",
                        )}
                        href={item.href}
                        onClick={closeMenu}
                      >
                        {item.label}
                        <span
                          aria-hidden="true"
                          className={cn(
                            "h-px w-5",
                            active ? "bg-gold" : "bg-gold/70",
                          )}
                        />
                      </Link>
                      <button
                        aria-controls={aboutPanelId}
                        aria-expanded={aboutExpanded}
                        aria-label={
                          aboutExpanded
                            ? "Collapse About sections"
                            : "Expand About sections"
                        }
                        className="grid size-11 shrink-0 place-items-center rounded-sm text-navy/70 transition-colors duration-300 ease-editorial hover:text-bronze focus-visible:text-bronze"
                        onClick={() =>
                          setAboutExpanded((expanded) => !expanded)
                        }
                        type="button"
                      >
                        <ChevronDown
                          className={cn(
                            "size-3.5 transition-transform duration-300 ease-editorial",
                            aboutExpanded && "rotate-180",
                          )}
                        />
                      </button>
                    </div>
                    <div
                      aria-hidden={!aboutExpanded}
                      className={cn(
                        "grid overflow-hidden transition-[grid-template-rows,opacity] duration-300 ease-editorial",
                        aboutExpanded
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0",
                      )}
                      id={aboutPanelId}
                      inert={!aboutExpanded}
                    >
                      <ul className="min-h-0 overflow-hidden border-l border-gold/60 pl-3">
                        {aboutNavigationSections.map((section) => (
                          <li key={section.id}>
                            <Link
                              className="flex min-h-11 items-center px-3 text-[0.65rem] font-medium uppercase tracking-[0.18em] text-navy/75 transition-colors duration-200 hover:text-bronze focus-visible:text-bronze"
                              href={section.href}
                              onClick={closeMenu}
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
                    <Link
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex min-h-14 items-center justify-between gap-4 text-[0.68rem] font-medium uppercase tracking-[0.2em] transition-colors duration-300 ease-editorial hover:text-navy",
                        active ? "text-navy" : "text-navy/75",
                      )}
                      href={item.href}
                      onClick={closeMenu}
                    >
                      {item.label}
                      <span
                        aria-hidden="true"
                        className={cn(
                          "h-px w-5",
                          active ? "bg-gold" : "bg-gold/70",
                        )}
                      />
                    </Link>
                  </li>
                );
              }

              return (
                <li key={item.href}>
                  <div className="flex min-h-14 items-center gap-2">
                    <Link
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex min-h-14 flex-1 items-center justify-between gap-4 text-[0.68rem] font-medium uppercase tracking-[0.2em] transition-colors duration-300 ease-editorial hover:text-navy",
                        active ? "text-navy" : "text-navy/75",
                      )}
                      href={item.href}
                      onClick={closeMenu}
                    >
                      {item.label}
                      <span
                        aria-hidden="true"
                        className={cn(
                          "h-px w-5",
                          active ? "bg-gold" : "bg-gold/70",
                        )}
                      />
                    </Link>
                    <button
                      aria-controls={projectsPanelId}
                      aria-expanded={projectsExpanded}
                      aria-label={
                        projectsExpanded
                          ? "Collapse project categories"
                          : "Expand project categories"
                      }
                      className="grid size-11 shrink-0 place-items-center rounded-sm text-navy/70 transition-colors duration-300 ease-editorial hover:text-bronze focus-visible:text-bronze"
                      onClick={() =>
                        setProjectsExpanded((expanded) => !expanded)
                      }
                      type="button"
                    >
                      <ChevronDown
                        className={cn(
                          "size-3.5 transition-transform duration-300 ease-editorial",
                          projectsExpanded && "rotate-180",
                        )}
                      />
                    </button>
                  </div>
                  <div
                    aria-hidden={!projectsExpanded}
                    className={cn(
                      "grid overflow-hidden transition-[grid-template-rows,opacity] duration-300 ease-editorial",
                      projectsExpanded
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0",
                    )}
                    id={projectsPanelId}
                    inert={!projectsExpanded}
                  >
                    <ul className="min-h-0 overflow-hidden border-l border-gold/60 pl-3">
                      <li>
                        <Link
                          className="flex min-h-11 items-center px-3 text-[0.65rem] font-medium uppercase tracking-[0.18em] text-navy/75 transition-colors duration-200 hover:text-bronze focus-visible:text-bronze"
                          href={allProjectsNavigationItem.href}
                          onClick={closeMenu}
                        >
                          {allProjectsNavigationItem.label}
                        </Link>
                      </li>
                      {projectCategories.map((category) => (
                        <li key={category.slug}>
                          <Link
                            className="flex min-h-11 items-center px-3 text-[0.65rem] font-medium uppercase tracking-[0.18em] text-navy/75 transition-colors duration-200 hover:text-bronze focus-visible:text-bronze"
                            href={projectCategoryHref(category.slug)}
                            onClick={closeMenu}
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

        <Link
          className="mt-6 inline-flex h-11 w-full items-center justify-center border border-navy bg-navy px-5 text-[0.65rem] font-medium uppercase tracking-[0.24em] text-ivory transition-colors duration-300 ease-editorial hover:border-gold hover:bg-gold hover:text-navy"
          href={enquiryHref}
          onClick={closeMenu}
        >
          Enquire now
        </Link>

        <p className="mt-6 text-[0.6rem] uppercase tracking-[0.3em] text-navy/45">
          Mumbai · Maharashtra
        </p>
      </div>
    </div>
  );
}
