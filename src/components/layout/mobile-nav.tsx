"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

import { cn } from "@/lib/cn";
import { enquiryHref, primaryNavigation } from "@/lib/site";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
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

      setOpen(false);
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [open]);

  return (
    <div className="relative lg:hidden">
      <button
        ref={buttonRef}
        aria-controls={panelId}
        aria-expanded={open}
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        className="relative grid size-11 place-items-center border border-navy/15 text-navy transition-colors duration-300 ease-editorial hover:border-gold hover:text-bronze"
        onClick={() => setOpen((current) => !current)}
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
            {primaryNavigation.map((item) => (
              <li key={item.href}>
                <Link
                  className="flex min-h-14 items-center justify-between gap-4 text-[0.68rem] font-medium uppercase tracking-[0.24em] text-navy/75 transition-colors duration-300 ease-editorial hover:text-navy"
                  href={item.href}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className="h-px w-5 bg-gold/70"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Link
          className="mt-6 inline-flex h-11 w-full items-center justify-center border border-navy bg-navy px-5 text-[0.65rem] font-medium uppercase tracking-[0.24em] text-ivory transition-colors duration-300 ease-editorial hover:border-gold hover:bg-gold hover:text-navy"
          href={enquiryHref}
          onClick={() => setOpen(false)}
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
