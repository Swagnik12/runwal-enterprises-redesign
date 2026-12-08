import Image from "next/image";

export function ArchitecturalStudy() {
  return (
    <figure className="relative">
      <div
        aria-hidden="true"
        className="absolute -left-3 -top-3 size-20 border-l border-t border-gold/60"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-3 -right-3 size-20 border-b border-r border-gold/60"
      />

      <div className="relative aspect-[4/5] overflow-hidden border border-navy/10 bg-white shadow-[0_32px_90px_-48px_rgba(23,38,56,0.45)]">
        <Image
          alt="Runwal Meadows residential development, official project image."
          className="object-cover"
          fill
          preload
          sizes="(min-width: 1024px) 42vw, 100vw"
          src="/images/runwal/runwal-meadows.webp"
        />
      </div>

      <figcaption className="mt-4 flex items-center justify-between gap-4 text-[0.58rem] font-medium uppercase tracking-[0.28em] text-navy/45">
        <span>Runwal Meadows</span>
        <span>Official project image</span>
      </figcaption>
    </figure>
  );
}
