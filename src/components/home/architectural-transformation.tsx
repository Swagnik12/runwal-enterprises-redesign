"use client";

import { useEffect, useRef } from "react";

const architecturalLines: [number, number, number, number][] = [
  [180, 356, 720, 356],
  [245, 356, 245, 156],
  [245, 156, 360, 156],
  [360, 156, 360, 102],
  [360, 102, 540, 102],
  [540, 102, 540, 156],
  [540, 156, 655, 156],
  [655, 156, 655, 356],
  [245, 206, 655, 206],
  [245, 256, 655, 256],
  [245, 306, 655, 306],
  [360, 156, 360, 356],
  [450, 102, 450, 356],
  [540, 156, 540, 356],
  [390, 132, 510, 132],
  [395, 356, 395, 296],
  [395, 296, 505, 296],
  [505, 296, 505, 356],
];

function randomValue(seed: number) {
  const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return value - Math.floor(value);
}

function round(value: number) {
  return Math.round(value * 1000) / 1000;
}

const lineTimings = architecturalLines.map((_, index) => {
  const start = 0.24 + randomValue(index + 720) * 0.18;
  return { start, end: start + 0.38 };
});

const particles = Array.from({ length: 64 }, (_, index) => {
  const lineIndex = index % architecturalLines.length;
  const line = architecturalLines[lineIndex];
  const position = randomValue(index + 1);
  const x = line[0] + (line[2] - line[0]) * position;
  const y = line[1] + (line[3] - line[1]) * position;
  const angle =
    Math.atan2(y - 228, x - 450) + (randomValue(index + 90) - 0.5) * 1.15;
  const distance = 32 + randomValue(index + 180) * 92;
  const lineTiming = lineTimings[lineIndex];

  return {
    x: round(x),
    y: round(y),
    dx: round(Math.cos(angle) * distance),
    dy: round(Math.sin(angle) * distance),
    radius: round(0.7 + randomValue(index + 270) * 0.55),
    opacity: round(0.62 + randomValue(index + 360) * 0.22),
    start: round(
      lineTiming.start - 0.08 + randomValue(index + 450) * 0.08,
    ),
    end: round(lineTiming.end + 0.05 + randomValue(index + 540) * 0.1),
  };
});

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function smoothstep(start: number, end: number, value: number) {
  const progress = clamp((value - start) / (end - start), 0, 1);
  return progress * progress * (3 - 2 * progress);
}

export function ArchitecturalTransformation() {
  const sectionRef = useRef<HTMLElement>(null);
  const structureRefs = useRef<(SVGPathElement | null)[]>([]);
  const statementRef = useRef<HTMLHeadingElement>(null);
  const particleRefs = useRef<(SVGCircleElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const statement = statementRef.current;

    if (!section || !statement) {
      return;
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    let frame = 0;

    const renderFrame = () => {
      frame = 0;

      if (reducedMotion.matches) {
        structureRefs.current.forEach((line) => {
          if (line) line.style.opacity = "1";
        });
        statement.style.opacity = "1";
        particleRefs.current.forEach((particle, index) => {
          if (!particle) return;
          particle.style.opacity = "0";
          particle.setAttribute("cx", String(particles[index].x));
          particle.setAttribute("cy", String(particles[index].y));
        });
        return;
      }

      const bounds = section.getBoundingClientRect();
      const progress = clamp(
        (window.innerHeight - bounds.top) /
          (window.innerHeight + bounds.height),
        0,
        1,
      );
      const reveal = smoothstep(0.28, 0.7, progress);
      const mobileScale = window.innerWidth < 640 ? 0.62 : 1;

      structureRefs.current.forEach((line, index) => {
        if (!line) return;
        const timing = lineTimings[index];
        const dissolve = smoothstep(timing.start, timing.end, progress);
        line.style.opacity = String(1 - dissolve * 0.98);
      });
      statement.style.opacity = String(0.4 + reveal * 0.6);

      particleRefs.current.forEach((particle, index) => {
        if (!particle) return;

        if (window.innerWidth < 640 && index >= 32) {
          particle.style.opacity = "0";
          return;
        }

        const particleData = particles[index];
        const travel = smoothstep(
          particleData.start,
          particleData.end,
          progress,
        );
        const appear = smoothstep(
          particleData.start - 0.06,
          particleData.start + 0.1,
          progress,
        );
        const settle = smoothstep(0.78, 0.98, progress);
        particle.setAttribute(
          "cx",
          String(particleData.x + particleData.dx * travel * mobileScale),
        );
        particle.setAttribute(
          "cy",
          String(particleData.y + particleData.dy * travel * mobileScale),
        );
        particle.style.opacity = String(
          appear * particleData.opacity * (1 - settle * 0.3),
        );
      });
    };

    const scheduleFrame = () => {
      if (!frame) {
        frame = window.requestAnimationFrame(renderFrame);
      }
    };

    window.addEventListener("scroll", scheduleFrame, { passive: true });
    window.addEventListener("resize", scheduleFrame, { passive: true });
    reducedMotion.addEventListener("change", scheduleFrame);
    scheduleFrame();

    return () => {
      window.removeEventListener("scroll", scheduleFrame);
      window.removeEventListener("resize", scheduleFrame);
      reducedMotion.removeEventListener("change", scheduleFrame);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      aria-labelledby="transformation-title"
      className="overflow-hidden border-b border-navy/10"
      ref={sectionRef}
    >
      <div className="mx-auto flex min-h-[62svh] w-full max-w-7xl flex-col items-center justify-center px-6 py-8 sm:min-h-[66svh] sm:px-8 sm:py-12 lg:px-12 lg:py-14">
        <p className="flex items-center gap-4 text-center text-[0.58rem] font-medium uppercase tracking-[0.3em] text-navy/55">
          <span aria-hidden="true" className="h-px w-8 bg-gold/80" />
          A shared foundation
          <span aria-hidden="true" className="h-px w-8 bg-gold/80" />
        </p>

        <svg
          aria-hidden="true"
          className="mb-[max(-7.222222%,-67px)] mt-[max(-8.333333%,-77px)] h-auto w-full max-w-[58rem] overflow-visible"
          fill="none"
          viewBox="0 0 900 460"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g
            stroke="#172638"
            strokeLinecap="square"
            strokeOpacity="0.66"
            strokeWidth="1.15"
          >
            {architecturalLines.map(([x1, y1, x2, y2], index) => (
              <path
                d={`M${x1} ${y1}L${x2} ${y2}`}
                key={index}
                ref={(element) => {
                  structureRefs.current[index] = element;
                }}
              />
            ))}
            <path
              d="M204 356V326H224M676 356V326H696"
              stroke="#C3A267"
              strokeOpacity="0.84"
            />
            <path
              d="M315 356V330M585 356V330"
              stroke="#C3A267"
              strokeOpacity="0.72"
            />
          </g>

          <g aria-hidden="true">
            {particles.map((particle, index) => (
              <circle
                cx={particle.x}
                cy={particle.y}
                fill="#C3A267"
                key={index}
                className={index >= 32 ? "max-sm:hidden" : undefined}
                r={particle.radius}
                ref={(element) => {
                  particleRefs.current[index] = element;
                }}
                style={{ opacity: 0 }}
              />
            ))}
          </g>

          <path
            d="M180 374H720"
            stroke="#C3A267"
            strokeOpacity="0.38"
            strokeWidth="1"
          />
          <circle cx="180" cy="374" fill="#C3A267" r="2" />
          <circle cx="720" cy="374" fill="#C3A267" r="2" />
        </svg>

        <h2
          className="mt-3 w-full max-w-6xl text-center font-serif text-[clamp(2.5rem,6.1vw,5.25rem)] font-normal leading-[1.05] tracking-[-0.035em] text-navy"
          id="transformation-title"
          ref={statementRef}
        >
          Where people live, work and gather.
        </h2>
        <p className="mt-3 text-center text-[0.58rem] font-medium uppercase tracking-[0.26em] text-navy/45">
          Residential · Commercial · Retail
        </p>
      </div>
    </section>
  );
}
