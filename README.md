# MHRP — Multi-Hazard Risk Planning

**Global Knowledge & Impacts Hub**

Knowledge. Science. Systems. Impacts.

MHRP is an international knowledge and intelligence portal connecting multi-hazard risk reduction, disaster resilience, environmental science, systems thinking, technology, research and academic/professional opportunities.

## Knowledge domains

- News & Events
- Courses & Professional Training
- Academic Opportunities & Funding
- Technologies & Emerging Innovations
- Software, Tools & Open Data
- Systems Thinking & Systematic Approaches
- Edges of Science & Frontier Research
- Articles, Papers & Scientific Reviews
- Science & Professional Social Media
- Knowledge & Impacts

## Stack

- Next.js App Router
- React
- Static export for GitHub Pages compatibility
- GitHub Actions for scheduled public-feed refresh
- Vercel project connected to this repository

## Local development

```bash
npm install
npm run dev
```

Build:

```bash
npm run build
```

## Social Intelligence

The dedicated `/social-intelligence/` page documents the current state of social-channel references, LinkedIn archive intake, data classification and privacy review. The current LinkedIn developer app is not an active OAuth integration: no redirect URI or approved scopes have been configured. The larger LinkedIn data archive request is pending; import begins only after the account holder downloads and supplies the ZIP. Existing Buffer-derived LinkedIn content is a manually curated snapshot, not a live feed. Private messages, contacts and sensitive account records must not be published. The separate M.A.S.A.QC quality-control channel is not part of MHRP disaster-risk content.

## Daily intelligence refresh

The workflow at `.github/workflows/daily-refresh.yml` runs daily at 05:17 UTC and can also be started manually. It collects public GDACS disaster alerts and relevant arXiv research preprints into `data/latest.json`, builds the static site, and publishes the refreshed artifact to GitHub Pages in a dependent deployment job.

Current automated coverage is limited to disaster alerts (GDACS) and research preprints (arXiv). Courses, academic funding, vacancies, software releases, technology announcements and social-media signals are currently represented by curated source directories and require additional source-specific adapters before they can be described as automatically refreshed.

A production-grade editorial pipeline should add source-specific adapters, rate limits, provenance metadata, deduplication, publication-date checks, expiry rules for opportunities, and human review for sensitive or high-impact claims. A successful scheduled workflow is not a guarantee that every source has published new content.

## Deployment

- GitHub repository: https://github.com/m-amin-saleh-ahmadi/MHRP
- GitHub Pages path: https://m-amin-saleh-ahmadi.github.io/MHRP/
- Vercel project: mhrp

The application is configured for static export. For Vercel, use the generated `out` directory as the output directory or switch to a server deployment before enabling server-only features.

## Editorial principles

- Link to original sources.
- Display original publication and verification timestamps.
- Distinguish verified information from preliminary findings and editorial interpretation.
- Never fabricate breaking-news items, funding amounts or application deadlines.
- Mark expired opportunities and preserve archived records.
