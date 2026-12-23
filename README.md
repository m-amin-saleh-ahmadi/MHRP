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

## Daily intelligence refresh

The workflow at `.github/workflows/daily-refresh.yml` runs daily at 05:17 UTC and can also be started manually. The current ingestion prototype collects public GDACS disaster alerts and arXiv research preprints into `data/latest.json`.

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
