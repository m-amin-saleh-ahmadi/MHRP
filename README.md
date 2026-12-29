# MHRP — Multi-Hazard Risk Planning

**Global Knowledge & Impacts Hub**

Knowledge. Science. Systems. Impacts.

MHRP is an international knowledge and intelligence portal connecting multi-hazard risk reduction, disaster resilience, environmental science, systems thinking, technology, research and academic/professional opportunities.

## Singular PINN + statistical multi-hazard decision engine

The canonical interactive workbench is [MHRP Singular Risk Engine](https://m-amin-saleh-ahmadi.github.io/MHRP/singular-risk-engine/). It connects physics-informed/statistical evidence, probabilistic scenario updating, compound/cascading hazard pathways, uncertainty propagation, multi-objective portfolio screening, Pareto analysis and MCDA. The architecture and scientific boundary are documented in [SINGULAR_RISK_ENGINE_ARCHITECTURE.md](docs/SINGULAR_RISK_ENGINE_ARCHITECTURE.md); its machine-readable module registry is [singular-risk-engine.json](data/singular-risk-engine.json). The research code includes a [PyTorch 1D shallow-water PINN scaffold](research/pinn/README.md) and [Bayesian/statistical scenario-learning utilities](research/statistical/probabilistic_scenario.py). The browser release is a transparent screening demonstrator, not a calibrated model or operational forecast.

## Knowledge domains

- News & Events
- Courses & Professional Training
- Professional Learning Hub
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

The dedicated `/social-intelligence/` page documents connected social channels, LinkedIn archive intake, data classification and privacy review. Buffer currently reports three connected channels (LinkedIn, Mastodon and Substack) and one published LinkedIn post; drafts are excluded from public display. Metricool identifies the connected Bluesky account `disasters-engineer.bsky.social`; the available Metricool connector tools expose analytics and scheduled/library content, not historical published-post retrieval. The LinkedIn developer app is not an active OAuth integration: no redirect URI or approved scopes have been configured. The larger LinkedIn data archive request is pending; import begins only after the account holder downloads and supplies the ZIP. Private messages, contacts and sensitive account records must not be published. The separate M.A.S.A.QC quality-control channel is not part of MHRP disaster-risk content.

## Trusted live feeds

`scripts/refresh-feeds.mjs` retrieves public records from GDACS (global disaster alerts), WMO Severe Weather Information Centre's listed Iran Meteorological Organization CAP/RSS endpoint, USGS Earthquake Hazards Program GeoJSON (M4.5+ past-day events), NASA EONET open natural events (past 30 days), and arXiv disaster/climate/geospatial research preprints. Each item retains its source, publication/event date and original URL. arXiv records are preprints and must not be described as peer-reviewed. ReliefWeb is listed as a trusted discovery source but its API is not activated until an approved `appname` is obtained, as required by its API documentation. The daily workflow refreshes these feeds and commits `data/latest.json`; GitHub Pages deploys the updated static site after that data commit. Source failures are recorded in the JSON rather than silently attributed to another provider.

## Daily intelligence refresh

The workflow at `.github/workflows/daily-refresh.yml` runs daily at 05:17 UTC and can also be started manually. It collects public GDACS disaster alerts and relevant arXiv research preprints into `data/latest.json`, builds the static site, and publishes the refreshed artifact to GitHub Pages in a dependent deployment job.

Current automated coverage includes five source adapters: GDACS disaster alerts, WMO SWIC / Iran Meteorological Organization warning feed, USGS earthquake events, NASA EONET natural events, and arXiv research preprints. Each adapter records source-level status, received/added counts and errors in `data/latest.json`. Courses, academic funding, vacancies, software releases, technology announcements and social-media signals remain curated discovery directories; they are not yet automatically refreshed by dedicated adapters.

A production-grade editorial pipeline should add source-specific adapters, rate limits, provenance metadata, deduplication, publication-date checks, expiry rules for opportunities, and human review for sensitive or high-impact claims. A successful scheduled workflow is not a guarantee that every source has published new content.

## Connected M.A.S.A. network

- [Central portal](https://m-amin-saleh-ahmadi.github.io/)
- [Fractal website and repository tree](https://m-amin-saleh-ahmadi.github.io/network/tree.html)
- [SDE Structural Engineering — integrated MHRP child branch](https://m-amin-saleh-ahmadi.github.io/MHRP/sde/)
- [Interactive network map](https://m-amin-saleh-ahmadi.github.io/network/)
- MHRP remains an autonomous specialist branch; shared navigation is for discovery and does not imply shared databases or publication permissions.

## Deployment

- Hosting policy: GitHub Pages only; static export; no external or paid hosting.
- Build workflow: `.github/workflows/pages.yml`
- Scheduled refresh and Pages deployment: `.github/workflows/daily-refresh.yml`
- GitHub repository: https://github.com/m-amin-saleh-ahmadi/MHRP
- GitHub Pages path: https://m-amin-saleh-ahmadi.github.io/MHRP/

The application is configured for static export. The only supported public deployment target for this project is GitHub Pages. The `pages.yml` workflow builds the static export and deploys it through GitHub Actions. Do not configure or use Vercel, Cloudflare Pages/Workers, Render, Replit hosting, or another external hosting provider for this site.

## Editorial principles

- Link to original sources.
- Display original publication and verification timestamps.
- Distinguish verified information from preliminary findings and editorial interpretation.
- Never fabricate breaking-news items, funding amounts or application deadlines.
- Mark expired opportunities and preserve archived records.


## Fractal federation node

This repository is an autonomous specialist node in the M.A.S.A. fractal federation. Its machine-readable boundary and interfaces are documented in [`data/masa-node.json`](data/masa-node.json). The shared root architecture is [Fractal Federation Architecture](https://github.com/m-amin-saleh-ahmadi/m-amin-saleh-ahmadi.github.io/blob/main/docs/FRACTAL_FEDERATION_ARCHITECTURE.md), with the [network flow model](https://github.com/m-amin-saleh-ahmadi/m-amin-saleh-ahmadi.github.io/blob/main/data/fractal-flow-model.json).

The node keeps its specialist scope, local calculations, tests and deployment independent. Shared navigation is discovery-only; data transfers require an explicit adapter or a reviewed, provenance-preserving hand-off. No navigation link grants write access or publication approval.


## Integrated SDE structural engineering branch

SDE is a subordinate specialist branch of MHRP, not a peer site in the M.A.S.A. network. Its static engineering workspace is published at `https://m-amin-saleh-ahmadi.github.io/MHRP/sde/` inside this repository's GitHub Pages deployment. MHRP owns the parent risk-reduction context; SDE supplies structural-system selection, performance-based design, engineering calculations, verification evidence and reviewed residual-risk feedback. The structural-resilience workflow links directly to the integrated SDE tools. Legacy `/SDE/` routes in the central portal are retained temporarily as compatibility entry points during migration.
