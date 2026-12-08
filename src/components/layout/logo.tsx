import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/cn";

type LogoProps = {
  tone?: "dark" | "light";
  className?: string;
};

export function Logo({ tone = "dark", className }: LogoProps) {
  const image = (
    <Image
      alt="Runwal Enterprises logo"
      className="h-16 w-auto object-contain"
      height={157}
      loading="eager"
      src="/runwal-logo-transparent.png"
      unoptimized
      width={188}
    />
  );

  return (
    <Link
      aria-label="Runwal Enterprises — home"
      className={cn(
        "group inline-flex items-center gap-3 rounded-sm focus-visible:outline-offset-4",
        className,
      )}
      href="/"
    >
      {tone === "light" ? (
        <span className="inline-flex bg-ivory p-1">{image}</span>
      ) : (
        image
      )}
    </Link>
  );
}
