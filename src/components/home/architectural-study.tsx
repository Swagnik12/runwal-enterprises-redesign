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

      <div className="relative overflow-hidden border border-navy/10 bg-white shadow-[0_32px_90px_-48px_rgba(23,38,56,0.45)]">
        <svg
          aria-label="Abstract architectural study in ivory, deep navy and champagne gold."
          className="h-auto w-full"
          role="img"
          viewBox="0 0 600 750"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <clipPath id="architectural-study-panel">
              <rect height="750" width="220" x="0" y="0" />
            </clipPath>
          </defs>

          <rect fill="#f4f0e7" height="750" width="600" />
          <rect fill="#172638" height="750" width="220" x="0" y="0" />
          <rect fill="#c3a267" height="750" width="1" x="220" y="0" />

          <g clipPath="url(#architectural-study-panel)">
            <text
              fill="#f4f0e7"
              fontFamily="var(--font-cormorant), Georgia, serif"
              fontSize="310"
              opacity="0.09"
              x="18"
              y="410"
            >
              R
            </text>
            <rect fill="#c3a267" height="1" opacity="0.7" width="148" x="36" y="96" />
            <rect fill="#c3a267" height="1" opacity="0.35" width="148" x="36" y="654" />
            <text
              fill="#f4f0e7"
              fontFamily="var(--font-jost), sans-serif"
              fontSize="8"
              letterSpacing="5"
              opacity="0.6"
              transform="rotate(-90 66 622)"
              x="66"
              y="622"
            >
              RUNWAL ENTERPRISES
            </text>
          </g>

          <rect
            fill="#ffffff"
            height="410"
            stroke="#172638"
            strokeOpacity="0.12"
            width="260"
            x="270"
            y="84"
          />
          <rect fill="#c3a267" height="24" width="24" x="300" y="114" />
          <text
            fill="#172638"
            fontFamily="var(--font-jost), sans-serif"
            fontSize="7"
            letterSpacing="3"
            opacity="0.5"
            x="338"
            y="131"
          >
            STUDY 01
          </text>
          <rect fill="#172638" height="1" opacity="0.12" width="200" x="300" y="170" />
          <circle
            cx="400"
            cy="304"
            fill="none"
            r="72"
            stroke="#c3a267"
            strokeWidth="1"
          />
          <path
            d="M328 304h144M400 232v144"
            opacity="0.55"
            stroke="#c3a267"
            strokeWidth="1"
          />
          <rect
            fill="none"
            height="58"
            stroke="#172638"
            strokeOpacity="0.18"
            width="82"
            x="300"
            y="402"
          />
          <rect
            fill="none"
            height="58"
            stroke="#172638"
            strokeOpacity="0.18"
            width="118"
            x="382"
            y="402"
          />
          <rect fill="#c3a267" height="1" opacity="0.55" width="200" x="300" y="492" />

          <rect fill="#172638" height="146" width="260" x="270" y="520" />
          <rect fill="#c3a267" height="1" opacity="0.7" width="200" x="300" y="556" />
          <text
            fill="#f4f0e7"
            fontFamily="var(--font-jost), sans-serif"
            fontSize="7"
            letterSpacing="3.4"
            opacity="0.58"
            x="300"
            y="600"
          >
            LIGHT / VOLUME / MATERIAL
          </text>
          <text
            fill="#c3a267"
            fontFamily="var(--font-cormorant), Georgia, serif"
            fontSize="28"
            x="300"
            y="642"
          >
            Est. 1978
          </text>

          <rect
            fill="none"
            height="749"
            stroke="#172638"
            strokeOpacity="0.12"
            width="599"
            x="0.5"
            y="0.5"
          />
        </svg>
      </div>

      <figcaption className="mt-4 flex items-center justify-between gap-4 text-[0.58rem] font-medium uppercase tracking-[0.28em] text-navy/45">
        <span>Study 01 · Light &amp; volume</span>
        <span>Mumbai</span>
      </figcaption>
    </figure>
  );
}
