import Link from "next/link";

import { cn } from "@/lib/cn";

type LogoProps = {
  tone?: "dark" | "light";
  className?: string;
};

export function Logo({ tone = "dark", className }: LogoProps) {
  const wordmark = tone === "light" ? "text-ivory" : "text-navy";
  const descriptor = tone === "light" ? "text-ivory/55" : "text-navy/55";

  return (
    <Link
      aria-label="Runwal Enterprises — home"
      className={cn(
        "group inline-flex items-center gap-3 rounded-sm focus-visible:outline-offset-4",
        className,
      )}
      href="/"
    >
      <span
        aria-hidden="true"
        className="grid size-10 shrink-0 place-items-center border border-gold/70 transition-colors duration-300 ease-editorial group-hover:border-gold"
      >
        <span className="font-serif text-[1.6rem] leading-none text-gold">
          R
        </span>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-serif text-[1.3rem] font-medium tracking-[0.16em]",
            wordmark,
          )}
        >
          RUNWAL
        </span>
        <span
          className={cn(
            "mt-1 text-[0.55rem] font-medium uppercase tracking-[0.36em]",
            descriptor,
          )}
        >
          Enterprises
        </span>
      </span>
    </Link>
  );
}
