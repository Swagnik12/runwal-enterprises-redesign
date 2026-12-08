# Runwal Enterprises — Concept Redesign

An independent concept redesign prepared for the Garage Collective AI Trainee
assessment. It is not the official Runwal Enterprises website.

## Run locally

Requires Node.js and npm.

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Routes

- `/` — Home
- `/projects` — Project listing and filters
- `/projects/7-mahalaxmi` — Captured 7 Mahalaxmi project information
- `/about` — About, leadership, philosophy, and awards
- `/nri-corner` — Informational NRI concept page
- `/contact` — Captured contact details and enquiry-form demonstration

Project facts and official image sources are documented in
[`docs/image-sources.md`](./docs/image-sources.md). The imagery is authorized
for this assessment; underlying copyright remains with its respective owner.

## Validation

```bash
npx eslint .
npm run build
```

To serve a production build locally, run `npm run start` after building.

## Assessment and privacy notes

- All routes intentionally emit `noindex`/`nofollow` metadata for the
  assessment concept.
- The enquiry form validates in the browser only. It does not transmit or
  store submitted information.
- Project and company details are presented with source-capture disclosures;
  unverified services, availability, prices, and aggregate figures are not
  represented as current facts.
- No environment variables are required by the application.

## Deployment

Deploy as a standard Next.js application using the locked dependencies and
the production build. Keep the assessment noindex settings in place for review.
Only change indexing behavior with explicit approval if a public, searchable
site is intended.
