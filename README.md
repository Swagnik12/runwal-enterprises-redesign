# Runwal Enterprises — Concept Website Redesign

A premium, responsive website concept for Runwal Enterprises, developed as part of the **Garage Collective AI Trainee Technical Assessment**.

**Live Website:** https://runwal-enterprises-redesign.vercel.app  
**GitHub Repository:** https://github.com/Swagnik12/runwal-enterprises-redesign

> This is an independent concept redesign created for assessment purposes. It is not the official Runwal Enterprises website.

---

## Project Overview

The objective was to audit the existing Runwal Enterprises website and redesign its digital experience with a stronger visual hierarchy, improved project discovery, responsive layouts, and clearer navigation.

The redesign follows a premium editorial direction, combining an ivory, navy, and champagne-gold palette with refined typography and authentic project imagery.

## Screenshots

### Homepage

![Homepage Desktop](docs/screenshots/after/home-desktop.png)

### Projects

![Projects Desktop](docs/screenshots/after/projects-desktop.png)

### Mobile Experience

![Homepage Mobile](docs/screenshots/after/home-mobile.png)

Additional before-and-after screenshots are available in [`docs/screenshots/`](docs/screenshots/).

## Key Features

- Premium editorial visual direction with responsive layouts.
- Responsive desktop and mobile navigation.
- Project portfolio with 24 project cards across Residential, Retail, and Commercial categories.
- Interactive project category filters.
- Dedicated 7 Mahalaxmi project detail page.
- About page with company information and leadership sections.
- NRI Corner and Contact pages.
- Scroll-driven architectural transformation on the homepage.
- Frontend enquiry form with browser-side validation.
- Assessment-specific noindex/nofollow metadata and visible disclaimer.

## Pages and Routes

| Route | Description |
|---|---|
| `/` | Homepage and featured developments |
| `/projects` | Project portfolio and filters |
| `/projects/7-mahalaxmi` | 7 Mahalaxmi project details |
| `/about` | Company information, leadership, and philosophy |
| `/nri-corner` | NRI information |
| `/contact` | Contact details and enquiry form |

## Technology Stack

- **Framework:** Next.js 16.5.0
- **Frontend:** React 19.3.1, TypeScript
- **Styling:** Tailwind CSS 4.3.3
- **Development tools:** ESLint, Git, npm
- **Deployment:** Vercel
- **AI assistance:** GitHub Copilot Chat in VS Code

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/Swagnik12/runwal-enterprises-redesign.git
```

Navigate into the project:

```bash
cd runwal-enterprises-redesign
```

Install dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

### Production Build

```bash
npm run lint
npm run build
npm run start
```

## Research and Documentation

The project includes supporting documentation:

- [`docs/audit/mobile-responsiveness-audit.md`](docs/audit/mobile-responsiveness-audit.md) — audit of the original website.
- [`docs/image-sources.md`](docs/image-sources.md) — image source inventory and attribution notes.
- [`docs/screenshots/before/`](docs/screenshots/before/) — selected original website evidence.
- [`docs/screenshots/after/`](docs/screenshots/after/) — redesigned website screenshots.
- [`AI_LOG.md`](AI_LOG.md) — AI tools, workflow, representative prompts, failures, corrections, and human decisions.

## Testing and Validation

The project was checked through:

- ESLint validation.
- Next.js production build.
- Route availability and image-loading checks.
- Responsive browser testing at 375px, 390px, and 768px CSS viewport widths.
- Lighthouse mobile audits on the Home and Projects pages.

Recorded Lighthouse scores:

| Category | Score |
|---|---:|
| Performance | 92 |
| Accessibility | 96 |
| Best Practices | 100 |
| SEO | 66 |

The SEO score reflects the intentional noindex/nofollow configuration required by the assessment. Lighthouse results cover the Home and Projects pages, not every route.

## Important Notes and Limitations

- This project is a concept redesign for the Garage Collective assessment only.
- All pages intentionally use noindex/nofollow metadata.
- The visible footer disclaimer identifies the website as an assessment concept.
- Company and project content is based on available source material; unverified details are not presented as confirmed facts.
- The enquiry form is a frontend demonstration. It validates input in the browser and does not transmit or store submitted information.
- Official imagery is used under the stated assessment authorization. Copyright remains with the respective owners.
- No application environment variables are required.

---

**Prepared by:** Swagnik Shit  
**Assessment:** Garage Collective — AI Trainee Technical Assessment  
**Year:** 2026
