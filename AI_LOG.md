# AI Use Log — Runwal Enterprises Concept Redesign

## Purpose and attribution

This log records how AI assistance was used for the Garage Collective
assessment concept redesign. It is not the official Runwal Enterprises
website.

The development assistant was **VS Code GitHub Copilot Chat**. It helped interpret requirements, research and organize source
material, draft and refine implementation changes, and run requested
verification. The work was directed and reviewed by the project owner; AI did
not autonomously decide the product scope or complete the project without
human direction.

Browser automation, PowerShell, Git, ESLint, Next.js build tooling, and
Lighthouse were used as development or verification tools, not as additional
AI systems. The available record does not identify a model version or another
AI agent.

## How AI assistance was used

- **Research:** Copilot helped organize findings from the official Runwal
  homepage, sitemap, About page, project listing, and linked project pages. It
  helped associate locally saved images with their source pages and original
  asset URLs. The inventory and limitations are recorded in
  [`docs/image-sources.md`](./docs/image-sources.md).
- **UX planning and design:** Copilot translated the owner’s requirements into
  page structures and interaction details while preserving the approved
  ivory, navy, champagne-gold, bronze, Cormorant Garamond, and Jost system.
  Planning covered the homepage, project discovery, About navigation, and the
  six assessment routes.
- **Coding:** Under specific requests, Copilot assisted with Next.js/React and
  TypeScript page and component changes, project filters, navigation,
  responsive layouts, the About sections, local image integration, and the
  frontend-only enquiry form. The architectural transformation uses inline
  SVG geometry and scroll progress with `requestAnimationFrame`; it includes
  reduced-motion handling and cleanup of listeners and frames.
- **Testing and debugging:** Copilot ran requested ESLint and production-build
  checks, and assisted with browser route, image, form, responsive, and
  Lighthouse checks. The final audit recorded all six routes loading with
  HTTP 200, no broken images or runtime errors, and passing ESLint and build.
  Mobile Lighthouse scores recorded for Home and Projects were 92 Performance,
  96 Accessibility, 100 Best Practices, and 66 SEO. The SEO score reflects the
  assessment’s intentional `noindex`/`nofollow` setting. Contrast findings
  were reported rather than silently treated as fixed.

## Representative prompt and review workflows

The following are **summaries, not verbatim prompts**:

1. Research official Runwal pages and match real image assets to the correct
   page or project; save source URLs and disclose unavailable or non-photographic
   assets rather than inventing authenticity.
2. Improve the existing homepage and project discovery experience without
   replacing the approved particle hero, changing the visual identity, or
   inventing company facts.
3. Implement and refine a scroll-driven architectural particle transformation,
   retaining natural scrolling, mobile fallback, and reduced-motion behavior.
4. Validate routes, responsive behavior, accessibility, forms, metadata, lint,
   build, and Git readiness; do not commit or push without instruction.

## AI limitations and corrections

1. **Particle effect initially read as a fade.** The owner’s review of the
   browser recording found that the first result looked like an opacity fade
   with decorative dots, not a structure dissolving into particles. Copilot
   refined it so architectural lines fade progressively while particles move
   outward with varied directions and staggered timing, and the statement
   becomes clearer.
2. **Hero composition was initially unbalanced.** The owner identified excess
   vertical whitespace and a partially clipped headline in viewport
   screenshots. Copilot adjusted the hero composition and responsive sizing
   without replacing the particle artwork or changing the sections below it.
3. **Starter documentation remained in the repository.** The final audit
   found that `README.md` still described the default Next.js template. It was
   replaced with project-specific setup, route, validation, and deployment
   notes.

These are documented mismatches or omissions, not claims of hidden tool
failures. The owner’s review was important in identifying and correcting them.

## Human decisions, review, and verification

The conversation records the project owner as having:

- Set the assessment scope, approved the premium editorial direction, and
  required preservation of the particle hero, routes, navigation, and core
  behavior.
- Confirmed that official Runwal photographs could be used for this
  assessment, while requiring accurate project matching, local source records,
  and clear labels for artist’s impressions.
- Reviewed browser recordings/screenshots and identified the particle-motion
  and hero-spacing issues described above.
- Required verified company and project facts, no invented leaders, awards, or
  statistics, an exact assessment disclaimer, `noindex` metadata, and a form
  that does not pretend to send a real enquiry.
- Specified validation expectations and directed selective Git staging while
  excluding recordings and other large evidence files.

Copilot made implementation edits and ran the recorded automated checks under
those instructions. The owner’s direct visual review and decisions are
documented; the available history does **not** reliably identify which
individual lines of code the owner may have personally authored. No claim of
sole manual authorship is made. Likewise, the history records the owner
specifying and reviewing tests, while command execution is recorded as
assistant/tool activity.

## Factual and licensing safeguards

- Company, project, and image claims were tied to official-source material and
  documented in the image inventory. Unverified locations, configurations,
  statuses, prices, and aggregate figures were not to be invented.
- The image ledger explicitly notes that a verified 7 Mahalaxmi exterior was
  not located; an official interior is identified as the hero image. It also
  identifies the R Galleria 2 asset as an artist’s impression rather than a
  photograph.
- The owner’s authorization is limited to this assessment and does not
  transfer Runwal’s copyright. The log does not imply broader reuse rights.
- The app metadata keeps the assessment noindex settings. The enquiry form
  validates in the browser and states that submitted information is neither
  transmitted nor saved.
- [`docs/audit/mobile-responsiveness-audit.md`](./docs/audit/mobile-responsiveness-audit.md)
  documents research on the **official reference website**, not a
  responsiveness audit of this redesign.

## Evidence limits

Exact original prompts are not reproduced here where only task summaries are
available. The retained record does not establish a model/version, use of any
other AI system, the owner’s line-by-line coding contributions, or image
licensing beyond the owner’s stated authorization for this assessment. The
Lighthouse scores above are recorded in the conversation; the temporary
machine-readable reports were not retained in the repository.
