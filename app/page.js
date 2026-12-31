'use client';

import { useMemo, useState } from "react";
import latestData from "../data/latest.json";
import socialData from "../data/social.json";

const sections = [
  { id: "news", icon: "◉", title: "News & Events", fa: "اخبار و رویدادها", desc: "Disasters, climate extremes, global policy, institutional developments and emerging risks.", tags: ["Disaster updates", "Climate", "Policy"], count: "Live sources" },
  { id: "courses", icon: "▤", title: "Courses & Training", fa: "دوره‌ها و آموزش", desc: "Professional courses, MOOCs, workshops, webinars, summer schools and certifications.", tags: ["Online courses", "Certificates", "Webinars"], count: "Learning" },
  { id: "learning-hub", icon: "✦", title: "Professional Learning Hub", fa: "آموزش تخصصی و گواهی‌نامه‌ها", desc: "Free UN, university and engineering courses with transparent certificate and credential status.", tags: ["UNU · UNITAR", "GIS & GeoAI", "Verified certificates"], count: "Open learning" },
  { id: "academic", icon: "⌂", title: "Academic Opportunities", fa: "فرصت‌های دانشگاهی", desc: "Funded PhD and MSc positions, postdoctoral fellowships, grants and research collaborations.", tags: ["PhD", "Scholarships", "Postdoc"], count: "Opportunities" },
  { id: "technology", icon: "⌘", title: "Technologies", fa: "فناوری‌ها", desc: "AI, Earth observation, digital twins, sensor networks, data assimilation and early warning.", tags: ["AI / ML", "Digital twins", "Early warning"], count: "Innovation" },
  { id: "software", icon: "▧", title: "Software & Tools", fa: "نرم‌افزار و ابزارها", desc: "Open-source and commercial tools, APIs, datasets, modelling engines and reproducible workflows.", tags: ["GIS", "Modelling", "Open source"], count: "Toolbox" },
  { id: "systems", icon: "⌘", title: "Systems Thinking", fa: "تفکر سیستمی", desc: "Complexity science, systems dynamics, causal inference, network science, foresight and governance.", tags: ["Complex systems", "Foresight", "Decision science"], count: "Methods" },
  { id: "structural-resilience", icon: "⌂", title: "Structural Design & Multi-Hazard Risk Reduction", fa: "طراحی سازه و کاهش خطرپذیری چندمخاطره‌ای", desc: "Integrate structural vulnerability, performance objectives, seismic and flood retrofit, strengthening, engineering verification and residual-risk feedback into risk-informed resilience planning.", tags: ["SDE integration", "Performance-based design", "Retrofit", "Residual risk"], count: "Core MHRP intervention" },
  { id: "future-foresight", icon: "◉", title: "Probabilistic Futures & Decision Intelligence", fa: "آینده‌نگاری احتمالاتی و هوشمندی تصمیم", desc: "Explore environmental and multi-hazard futures, update scenario probabilities with evidence, compare integrated mitigation portfolios using multi-criteria, multi-attribute and multi-objective methods, and identify robust Pareto-efficient pathways.", tags: ["Probabilistic foresight", "Bayesian evidence update", "MCDA / MCDM", "Pareto & robustness"], count: "Future decision lab" },
  { id: "singular-risk-engine", icon: "✧", title: "Singular PINN & Statistical Multi-Hazard Engine", fa: "هسته سینگولار PINN و یادگیری آماری مخاطرات چندگانه", desc: "Connect physics-informed and statistical learning, compound-hazard futures, uncertainty propagation, cascade pathways, multi-objective portfolios, Pareto analysis and transparent MCDA in one shared decision kernel.", tags: ["PINN + Statistical Learning", "Probabilistic Futures", "Portfolio Optimisation", "Robust MCDA"], count: "Integrated decision kernel" },
  { id: "frontiers", icon: "✳", title: "Edges of Science", fa: "مرزهای دانش", desc: "Frontier research, emerging theories, unresolved questions and interdisciplinary discoveries.", tags: ["Frontier research", "Emerging methods", "Open questions"], count: "Frontiers" },
  { id: "articles", icon: "▤", title: "Articles & Research", fa: "مقالات و پژوهش‌ها", desc: "Peer-reviewed papers, systematic reviews, preprints, technical reports and research explainers.", tags: ["Journal papers", "Reviews", "Preprints"], count: "Evidence" },
  { id: "social", icon: "◎", title: "Science & Social Media", fa: "رسانه و شبکه‌های علمی", desc: "Curated expert discussions, institutional announcements, researcher profiles and scientific communities.", tags: ["Research voices", "Communities", "Video"], count: "Community" },
  { id: "knowledge", icon: "◈", title: "Knowledge & Impacts", fa: "دانش و اثرگذاری", desc: "Knowledge-to-action, impact pathways, loss and damage, resilience outcomes and evaluation.", tags: ["Evidence to action", "Impact", "Resilience"], count: "Outcomes" }
];

const sources = [
  { name: "UNDRR", area: "Disaster risk reduction", url: "https://www.undrr.org/" },
  { name: "PreventionWeb", area: "Risk knowledge & practice", url: "https://www.preventionweb.net/" },
  { name: "GDACS", area: "Global disaster alerts", url: "https://www.gdacs.org/" },
  { name: "USGS Earthquake Hazards", area: "Official real-time earthquake catalogue", url: "https://earthquake.usgs.gov/earthquakes/feed/v1.0/" },
  { name: "NASA EONET", area: "Curated near-real-time natural events", url: "https://eonet.gsfc.nasa.gov/" },
  { name: "WMO Severe Weather Information Centre", area: "National official CAP warning feeds", url: "https://severeweather.wmo.int/sources.html" },
  { name: "ReliefWeb", area: "Humanitarian updates", url: "https://reliefweb.int/" },
  { name: "WMO", area: "Weather, water & climate", url: "https://wmo.int/" },
  { name: "Copernicus", area: "Earth observation", url: "https://www.copernicus.eu/" },
  { name: "NASA Earthdata", area: "Earth science data", url: "https://www.earthdata.nasa.gov/" },
  { name: "EM-DAT", area: "Disaster data", url: "https://www.emdat.be/" },
  { name: "EURAXESS", area: "Research careers & funding", url: "https://euraxess.ec.europa.eu/jobs" },
  { name: "DAAD", area: "Study & research funding", url: "https://www.daad.de/en/" },
  { name: "FindAPhD", area: "Doctoral opportunities", url: "https://www.findaphd.com/" },
  { name: "OpenAlex", area: "Open scholarly metadata", url: "https://openalex.org/" },
  { name: "arXiv", area: "Research preprints", url: "https://arxiv.org/" },
  { name: "Zenodo", area: "Research outputs & data", url: "https://zenodo.org/" },
  { name: "QGIS", area: "Open-source GIS", url: "https://qgis.org/" },
  { name: "OpenStreetMap", area: "Collaborative geospatial data", url: "https://www.openstreetmap.org/" }
];

const opportunities = [
  { type: "Fully funded PhD · International applicants", title: "Loughborough — Uncertainty propagation in urban flood forecasting", detail: "3.5 years · October 2027 start · deadline 13 January 2027. GPU-accelerated flood modelling, uncertainty calibration and physics-informed AI. International funding listed; verify award conditions.", url: "https://www.lboro.ac.uk/study/postgraduate/research-degrees/phd-opportunities/uncertainty-propagation-urban-flood/" },
  { type: "Fully funded PhD · International applicants", title: "Loughborough — Trustworthy AI for flood warning", detail: "3.5 years · October 2027 start · deadline 13 January 2027. Probabilistic forecasts, agentic AI, impact knowledge and emergency decision support.", url: "https://www.lboro.ac.uk/study/postgraduate/research-degrees/phd-opportunities/trustworthy-agentic-ai/" },
  { type: "Fully funded PhD · Closing soon", title: "CSIC–UCM Madrid — AI prediction of extreme events", detail: "Four years · Spring 2027 start · deadline 31 December 2026 or until filled. AI weather prediction, extreme-event attribution and climate science. Confirm international eligibility with the host.", url: "https://bernatj.github.io/assets/pdf/PhD_offer_ADAPTX.pdf" },
  { type: "Funding & doctoral search", title: "UCL Risk & Disaster Reduction — PhD funding", detail: "Doctoral funding routes across climate risk, early warning, earthquake risk, wildfire resilience and tsunami modelling. Check each studentship's nationality and fee-status rules.", url: "https://www.ucl.ac.uk/mathematical-physical-sciences/risk-disaster-reduction/study/phd-study/funding" }
];

const feedItems = [
  { category: "Disaster intelligence", title: "Global Disaster Alert and Coordination System", detail: "Official global alerts and situational information for major natural hazards.", source: "GDACS", url: "https://www.gdacs.org/" },
  { category: "Research", title: "arXiv — Earth and related sciences", detail: "New preprints across geophysics, climate, computation and interdisciplinary science.", source: "arXiv", url: "https://arxiv.org/list/physics.geo-ph/recent" },
  { category: "Knowledge", title: "PreventionWeb latest resources", detail: "Research, policy, practice and knowledge resources for disaster risk reduction.", source: "PreventionWeb", url: "https://www.preventionweb.net/" }
];

const domainResources = {
  courses: [
    { name: "UN CC:e-Learn", area: "Climate and environmental learning", url: "https://unccelearn.org/" },
    { name: "World Bank Open Learning Campus", area: "Development, resilience and disaster risk", url: "https://olc.worldbank.org/" },
    { name: "WMO ETRP", area: "Meteorological and hydrological training", url: "https://etrp.wmo.int/" },
    { name: "FEMA Independent Study", area: "Emergency management training", url: "https://training.fema.gov/is/" },
    { name: "FAO eLearning Academy", area: "Food systems, climate and resilience", url: "https://elearning.fao.org/" }
  ],
  technology: [
    { name: "NASA Earthdata", area: "Earth observation and remote sensing", url: "https://www.earthdata.nasa.gov/" },
    { name: "Copernicus Data Space", area: "Satellite data and services", url: "https://dataspace.copernicus.eu/" },
    { name: "ECMWF", area: "Weather prediction and climate data", url: "https://www.ecmwf.int/" },
    { name: "NOAA", area: "Atmospheric, oceanic and hazard science", url: "https://www.noaa.gov/" },
    { name: "ESA Earth Observation", area: "Earth observation missions", url: "https://www.esa.int/Applications/Observing_the_Earth" }
  ],
  software: [
    { name: "QGIS", area: "Open-source geospatial analysis", url: "https://qgis.org/" },
    { name: "GRASS GIS", area: "Geospatial modelling and analysis", url: "https://grass.osgeo.org/" },
    { name: "PostGIS", area: "Spatial database engine", url: "https://postgis.net/" },
    { name: "CesiumJS", area: "3D geospatial visualization", url: "https://cesium.com/platform/cesiumjs/" },
    { name: "Leaflet", area: "Interactive web maps", url: "https://leafletjs.com/" },
    { name: "OpenQuake", area: "Seismic hazard and risk", url: "https://www.globalquakemodel.org/openquake" },
    { name: "CLIMADA", area: "Climate risk and impact modelling", url: "https://climada-python.readthedocs.io/" },
    { name: "InaSAFE", area: "Hazard impact scenario analysis", url: "https://inasafe.org/" }
  ],
  systems: [
    { name: "System Dynamics Society", area: "Systems modelling and feedback", url: "https://systemdynamics.org/" },
    { name: "International Society for the Systems Sciences", area: "Systems science and practice", url: "https://isss.org/" },
    { name: "Society for Risk Analysis", area: "Risk analysis methods and community", url: "https://www.sra.org/" },
    { name: "PyMC", area: "Bayesian statistical modelling", url: "https://www.pymc.io/" },
    { name: "SALib", area: "Global sensitivity analysis", url: "https://salib.readthedocs.io/" },
    { name: "NetworkX", area: "Complex networks and graph analysis", url: "https://networkx.org/" }
  ],
  frontiers: [
    { name: "Physics-informed machine learning", area: "Physics-guided learning and PINNs", url: "https://arxiv.org/search/?query=physics-informed+neural+networks&searchtype=all" },
    { name: "Compound extremes", area: "Compound and cascading hazard research", url: "https://www.ipcc.ch/" },
    { name: "Earth observation AI", area: "AI for geospatial intelligence", url: "https://www.earthdata.nasa.gov/" },
    { name: "Digital twins", area: "Dynamic modelling of cities and infrastructure", url: "https://www.copernicus.eu/" },
    { name: "Causal inference", area: "Causal discovery and risk pathways", url: "https://www.causalscience.org/" }
  ],
  articles: [
    { name: "arXiv", area: "Research preprints — not necessarily peer-reviewed", url: "https://arxiv.org/" },
    { name: "OpenAlex", area: "Open scholarly discovery", url: "https://openalex.org/" },
    { name: "Crossref", area: "DOI and scholarly metadata", url: "https://www.crossref.org/" },
    { name: "DOAJ", area: "Open access journals", url: "https://doaj.org/" },
    { name: "Zenodo", area: "Research data, code and outputs", url: "https://zenodo.org/" }
  ],
  social: [
    { name: "UNDRR", area: "Institutional updates and expert discussions", url: "https://www.linkedin.com/company/undrr/" },
    { name: "WMO", area: "Weather and climate science updates", url: "https://www.linkedin.com/company/world-meteorological-organization/" },
    { name: "NASA Earth", area: "Earth science and satellite updates", url: "https://www.youtube.com/@NASAEarth" },
    { name: "PreventionWeb", area: "Disaster risk knowledge community", url: "https://www.preventionweb.net/" },
    { name: "ReliefWeb", area: "Humanitarian information network", url: "https://reliefweb.int/" }
  ]
};

function ResourceSection({ id, number, title, description, resources }) {
  return (
    <section id={id} className="section wrap">
      <div className="section-head">
        <div>
          <div className="eyebrow">{number} — CURATED KNOWLEDGE RESOURCES</div>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
        <span className="source-count">{resources.length} RESOURCES</span>
      </div>
      <div className="source-grid">
        {resources.map((resource) => (
          <a href={resource.url} target="_blank" rel="noreferrer" className="source-item" key={resource.name}>
            <span className="source-mark">{resource.name.slice(0, 1)}</span>
            <span><b>{resource.name}</b><small>{resource.area}</small></span>
            <em>↗</em>
          </a>
        ))}
      </div>
    </section>
  );
}

const pillars = [
  ["Knowledge", "Evidence, data, theory and learning"],
  ["Science & technology", "Discovery, computation and innovation"],
  ["Systems & planning", "Complexity, foresight and decisions"],
  ["Impacts", "Risk reduction, resilience and development"]
];

export default function Home() {
  const [language, setLanguage] = useState("en");
  const [query, setQuery] = useState("");
  const [active, setActive] = useState("all");
  const [showAllSources, setShowAllSources] = useState(false);
  const isFa = language === "fa";
  const visibleSections = useMemo(() => sections.filter((s) => {
    const matchesText = (s.title + " " + s.desc + " " + s.tags.join(" ") + " " + s.fa).toLowerCase().includes(query.toLowerCase());
    const matchesTab = active === "all" || s.id === active;
    return matchesText && matchesTab;
  }), [query, active]);

  const currentFeed = latestData.items || [];
  const selectedFeed = [
    currentFeed.find((item) => item.category === "Disaster alert"),
    currentFeed.find((item) => item.category === "Official weather warning"),
    currentFeed.find((item) => item.category === "Earthquake"),
    currentFeed.find((item) => item.category === "Natural event"),
    ...currentFeed.filter((item) => item.category === "Research preprint").slice(0, 2)
  ].filter(Boolean);
  const displayFeed = (selectedFeed.length ? selectedFeed : currentFeed.slice(0, 3)).map((item) => {
    const summary = item.summary || "Open the original source for the full update.";
    return {
      category: item.category,
      title: item.title,
      detail: summary.length > 185 ? summary.slice(0, 182) + "…" : summary,
      source: item.source,
      url: item.url
    };
  });
  const feedCards = displayFeed.length ? displayFeed : feedItems;

  return (
    <main dir={isFa ? "rtl" : "ltr"} className={isFa ? "fa" : ""}>
      <div className="topline"><span>INDEPENDENT SCIENTIFIC KNOWLEDGE PLATFORM</span><span>GLOBAL · INTERDISCIPLINARY · EVIDENCE-LED</span></div>
      <header className="header wrap">
        <a className="brand" href="#" aria-label="MHRP home"><span className="brand-mark">M</span><span><b>MHRP</b><small>MULTI-HAZARD RISK PLANNING</small></span></a>
        <nav className="nav"><a href="#domains">{isFa ? "حوزه‌ها" : "Explore"}</a><a href="#opportunities">{isFa ? "فرصت‌ها" : "Opportunities"}</a><a href="./intelligence/">{isFa ? "علم و فناوری" : "Research & Tech"}</a><a href="./methodology-lab.html">{isFa ? "آزمایشگاه روش‌شناسی و اثرگذاری" : "Methodology, Impact & References"}</a><a href="./structural-resilience/">{isFa ? "تاب‌آوری سازه‌ای و تلفیق چندمخاطره‌ای" : "Structural Resilience & Multi-Hazard Fusion"}</a><a href="./future-foresight/">{isFa ? "آینده‌نگاری احتمالاتی و تصمیم‌گیری چندمعیاره" : "Probabilistic Futures & Decision Lab"}</a><a href="./singular-risk-engine/">{isFa ? "هسته سینگولار PINN و یادگیری آماری مخاطرات چندگانه" : "Singular PINN + Statistical Risk Engine"}</a><a href="/MHRP/sde/">{isFa ? "مهندسی سازه SDE" : "SDE Structural Engineering"}</a><a href="./mhrp-planning-guide.html">{isFa ? "راهنمای برنامه‌ریزی تاب‌آوری" : "Resilience Planning Guide"}</a><a href="./library/">{isFa ? "کتابخانه علمی" : "Scientific Library"}</a><a href="#sources">{isFa ? "منابع" : "Sources"}</a><a href="./social-intelligence/">{isFa ? "هوشمندی اجتماعی" : "Social intelligence"}</a><a href="#impact">{isFa ? "اثرگذاری" : "Impacts"}</a><a href="./engineering-handbook.html">{isFa ? "راهنمای جامع مهندسی و تاب‌آوری" : "Engineering Handbook"}</a><a href="./advanced-resilience-lab.html">{isFa ? "آزمایشگاه محاسبات تاب‌آوری" : "Advanced Resilience Lab"}</a></nav>
        <button className="lang" onClick={() => setLanguage(isFa ? "en" : "fa")}>{isFa ? "EN" : "FA"} ↗</button>
      </header>

      <section className="hero wrap">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse"></span> GLOBAL KNOWLEDGE & IMPACTS HUB</div>
          <h1>{isFa ? <>دانش برای درک بهتر؛<br/><em>علم برای اثرگذاری بیشتر.</em></> : <>Knowledge to understand.<br/><em>Science to make an impact.</em></>}</h1>
          <p>{isFa ? "مرجع بین‌المللی دانش، پژوهش، فناوری و فرصت‌ها برای برنامه‌ریزی کاهش خطرپذیری مخاطرات چندگانه و توسعه تاب‌آور." : "An international intelligence platform connecting research, frontier science, technologies, opportunities and systems thinking to advance multi-hazard risk reduction and resilient development."}</p>
          <div className="hero-actions"><a className="button primary" href="#domains">{isFa ? "کاوش دانش" : "Explore knowledge"} <span>↗</span></a><a className="button secondary" href="#opportunities">{isFa ? "فرصت‌های تازه" : "Find opportunities"} <span>→</span></a><button className="button secondary" type="button" onClick={() => window.dispatchEvent(new CustomEvent("masa:result-ready", { detail: { record_id: "mhrp-knowledge-" + Date.now(), source_site: "mhrp", units: {}, method: "MHRP curated public knowledge and multi-hazard intelligence feed", assumptions: ["Items are discovery records and require source-level review before operational use", "Preprints are not peer-reviewed unless independently verified", "This knowledge feed is not an official emergency warning service"], data: { generated_at: latestData.generatedAt, item_count: latestData.itemCount, items: (latestData.items || []).slice(0, 25), sources: latestData.sources || [] }, provenance: { sources: [{ uri: location.href, id: "mhrp-public-knowledge-feed" }] }, validation_status: "pending" } }))}>{isFa ? "اشتراک محلی داده‌ها" : "Share knowledge feed locally"} ↗</button></div>
          <div className="hero-meta"><span>01 / KNOWLEDGE</span><span>02 / SYSTEMS</span><span>03 / IMPACTS</span></div>
        </div>
        <div className="hero-visual hero-photo">
          <img className="hero-image" src="https://assets.science.nasa.gov/dynamicimage/assets/science/esd/eo/images/iotd/2026/a-trio-of-tropical-cyclones-in-the-pacific/pacificstorms_epic_20260901_lrg.jpg?crop=faces%2Cfocalpoint&fit=clip&h=1598&w=1598" alt="NASA EPIC satellite view of three tropical cyclones over the Pacific Ocean" />
          <div className="hero-image-shade"></div>
          <div className="hero-image-label"><span className="live-dot"></span><b>EARTH SYSTEM INTELLIGENCE</b><small>OBSERVE · MODEL · ANTICIPATE · REDUCE RISK</small></div>
          <div className="visual-caption">IMAGE: NASA / DSCOVR-EPIC · 01 SEP 2026</div>
        </div>
      </section>

      <section className="ticker"><div className="ticker-inner"><span>NEWS & EVENTS</span><i>✳</i><span>ACADEMIC OPPORTUNITIES</span><i>✳</i><span>FRONTIER SCIENCE</span><i>✳</i><span>SYSTEMS THINKING</span><i>✳</i><span>KNOWLEDGE & IMPACTS</span><i>✳</i><span>TECHNOLOGY & TOOLS</span></div></section>

      <section className="visual-showcase wrap">
        <div className="showcase-heading"><div><div className="eyebrow">SCIENCE IN VIEW · EARTH OBSERVATION TO DECISION</div><h2>{isFa ? "فناوری‌هایی که زمین را قابل فهم می‌کنند" : "See the science behind risk."}</h2><p>{isFa ? "از داده‌های ماهواره‌ای و نقشه‌برداری مخاطرات تا دوقلوهای دیجیتال و تصمیم‌سازی تاب‌آور." : "From satellite observations and hazard mapping to digital twins and evidence-led resilience decisions."}</p></div><a className="text-link" href="./intelligence/">Explore research & technology ↗</a></div>
        <div className="visual-card-grid">
          <a className="visual-card visual-card-wide" href="https://www.copernicus.eu/en/media/image-day-gallery/floods-bundaberg-australia" target="_blank" rel="noreferrer">
            <img src="https://www.copernicus.eu/system/files/styles/image_of_the_day/private/2026-03/image_day/20260313_Floods%20Australia.png?itok=2zFSuzFE" alt="Copernicus Sentinel satellite flood extent mapping in Bundaberg, Australia" loading="lazy"/>
            <span className="visual-card-caption"><b>01 / EARTH OBSERVATION</b><strong>Satellite-based flood intelligence</strong><small>Copernicus · Sentinel · SAR mapping</small></span>
          </a>
          <a className="visual-card" href="https://science.nasa.gov/earth/earth-observatory/wildfire-maps-help-firefighters-in-real-time-154225/" target="_blank" rel="noreferrer">
            <img src="https://assets.science.nasa.gov/dynamicimage/assets/science/esd/eo/images/imagerecords/154000/154225/castleberry_aviris_20250319_lrg.jpg?crop=faces%2Cfocalpoint&fit=clip&h=1250&w=1440" alt="NASA airborne infrared wildfire mapping" loading="lazy"/>
            <span className="visual-card-caption"><b>02 / HAZARD INTELLIGENCE</b><strong>Thermal sensing & wildfire monitoring</strong><small>NASA · AVIRIS-3 · infrared data</small></span>
          </a>
          <a className="visual-card" href="https://cesium.com/blog/2024/05/01/cesium-releases-in-may-2024/" target="_blank" rel="noreferrer">
            <img src="https://images.prismic.io/cesium/Zg3BwjskWekewCgR_TMG_TokyoDigitalTwin3DViewer.png?auto=compress%2Cformat&w=1999" alt="Cesium 3D city digital twin visualization" loading="lazy"/>
            <span className="visual-card-caption"><b>03 / DIGITAL TWINS</b><strong>3D cities & critical infrastructure</strong><small>Cesium · 3D Tiles · geospatial systems</small></span>
          </a>
        </div>
        <div className="visual-card-grid visual-card-grid-extra">
          <a className="visual-card" href="https://www.copernicus.eu/en/media/image-day-gallery/catastrophic-earthquake-turkiye-activities-copernicus-emergency-management" target="_blank" rel="noreferrer">
            <img src="https://www.copernicus.eu/system/files/styles/image_of_the_day/private/2023-02/image_day/20230210_EMSR648_AoI04.png?itok=P-1Vhdr-" alt="Copernicus Emergency Management Service earthquake damage assessment map in Türkiye" loading="lazy"/>
            <span className="visual-card-caption"><b>04 / SEISMIC RISK</b><strong>Earthquake impact & damage mapping</strong><small>Copernicus EMS · Rapid Mapping</small></span>
          </a>
          <a className="visual-card" href="https://science.data.nasa.gov/disasters/news-events-stories/tools-you-can-use-mapping-flood-impacts" target="_blank" rel="noreferrer">
            <img src="https://d2pn8kiwq2w21t.cloudfront.net/original_images/Opera-Hero-Overview-Infographic-v6.jpg" alt="NASA OPERA remote sensing products for surface disturbance, vertical land motion and hazards" loading="lazy"/>
            <span className="visual-card-caption"><b>05 / INSAR & SAR</b><strong>Surface change & ground deformation</strong><small>NASA JPL · OPERA · Sentinel-1</small></span>
          </a>
          <a className="visual-card" href="https://research.ibm.com/blog/prithvi2-geospatial" target="_blank" rel="noreferrer">
            <img src="https://research.ibm.com/_next/image?q=75&url=https%3A%2F%2Fresearch-website-prod-cms-uploads.s3.us.cloud-object-storage.appdomain.cloud%2FValencia_Short_Smaller_2_3666552c1b.gif&w=640" alt="Geospatial flood modelling and satellite data visualization for Valencia" loading="lazy"/>
            <span className="visual-card-caption"><b>06 / GEOAI & MODELLING</b><strong>AI-enabled flood intelligence</strong><small>Geospatial foundation models · Earth observation</small></span>
          </a>
        </div>
        <p className="image-credit">Visual sources: NASA Earth Observatory / DSCOVR-EPIC, Copernicus EMS, NASA JPL / OPERA, IBM Research and Cesium. Images link to original publishers; imagery is illustrative and must not be interpreted as a live warning layer.</p>
      </section>

      <section className="science-framework wrap">
        <div className="eyebrow">SCIENTIFIC FRAMEWORK · END-TO-END RISK INTELLIGENCE</div>
        <h2>From hazard processes to risk-informed decisions</h2>
        <p className="science-intro">MHRP organizes multi-hazard risk analysis as a traceable scientific workflow. Hazard intensity alone is not risk: exposure, vulnerability, coping capacity, cascading dependencies and uncertainty shape consequences.</p>
        <div className="science-process">
          <article><span>01</span><b>Earth-system observations</b><small>Satellite EO · radar · gauges · seismic networks · weather stations · citizen observations</small></article>
          <article><span>02</span><b>Hazard characterization</b><small>Frequency · magnitude · duration · footprint · intensity measures · climate scenarios</small></article>
          <article><span>03</span><b>Exposure & vulnerability</b><small>Population · buildings · lifelines · land use · social vulnerability · fragility functions</small></article>
          <article><span>04</span><b>Multi-risk & cascading analysis</b><small>Compound events · conditional dependence · networks · domino effects · systemic failure</small></article>
          <article><span>05</span><b>Uncertainty & validation</b><small>Bayesian inference · ensembles · sensitivity · hindcasts · independent validation</small></article>
          <article><span>06</span><b>Decision support & learning</b><small>Early warning · land-use planning · resilient investment · recovery · monitoring</small></article>
        </div>
        <div className="science-footnote">Conceptual structure informed by UNDRR disaster-risk terminology, Copernicus Emergency Management Service workflows and NASA Earth-observation applications. MHRP is an independent knowledge platform, not an operational warning authority.</div>
        <div className="science-links"><a href="https://www.undrr.org/terminology" target="_blank" rel="noreferrer">UNDRR terminology ↗</a><a href="https://mapping.emergency.copernicus.eu/about/" target="_blank" rel="noreferrer">Copernicus EMS methodology ↗</a><a href="https://disasters.nasa.gov/" target="_blank" rel="noreferrer">NASA Disasters Portal ↗</a></div>
      </section>

      <section id="domains" className="section wrap">
        <div className="section-head"><div><div className="eyebrow">01 — EXPLORE THE KNOWLEDGE LANDSCAPE</div><h2>{isFa ? "حوزه‌های دانشی" : "Explore the domains"}</h2><p>{isFa ? "یک ساختار یکپارچه برای دانش، فرصت‌ها، فناوری و اثرگذاری." : "A structured gateway to research, opportunities, technologies and real-world outcomes."}</p></div><div className="section-number">13 <small>DOMAINS</small></div></div>
        <div className="filters"><div className="search"><span>⌕</span><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={isFa ? "جست‌وجو در حوزه‌ها..." : "Search knowledge domains..."} /></div><div className="filter-tabs"><button className={active === "all" ? "selected" : ""} onClick={() => setActive("all")}>{isFa ? "همه" : "All"}</button><button className={active === "academic" ? "selected" : ""} onClick={() => setActive("academic")}>Academic</button><button className={active === "technology" ? "selected" : ""} onClick={() => setActive("technology")}>Technology</button><button className={active === "knowledge" ? "selected" : ""} onClick={() => setActive("knowledge")}>Impacts</button></div></div>
        <div className="domain-grid">{visibleSections.map((s, i) => <a href={s.id === "learning-hub" ? "./learning/" : s.id === "structural-resilience" ? "./structural-resilience/" : s.id === "future-foresight" ? "./future-foresight/" : s.id === "singular-risk-engine" ? "./singular-risk-engine/" : "#" + s.id} className="domain-card" key={s.id}><div className="card-top"><span className="card-icon">{s.icon}</span><span className="card-index">0{i + 1}</span></div><h3>{isFa ? s.fa : s.title}</h3><p>{s.desc}</p><div className="tag-row">{s.tags.map((t) => <span key={t}>{t}</span>)}</div><div className="card-foot"><span>{s.count}</span><b>↗</b></div></a>)}</div>
        {visibleSections.length === 0 && <div className="empty">No domains match this search. Try another term.</div>}
      </section>

      <section id="academic" className="opportunity-band"><div id="opportunities" className="wrap opportunity-layout"><div><div className="eyebrow light">02 — CAREER & ACADEMIC MOBILITY</div><h2>{isFa ? "فرصت‌های علمی، تحصیلی و حرفه‌ای" : "Move your research forward."}</h2><p>{isFa ? "دسترسی مستقیم به منابع معتبر فرصت‌های دانشگاهی، فاند و مسیرهای شغلی بین‌المللی." : "A curated gateway to credible academic positions, scholarships, research funding and international careers."}</p><a className="button light-button" href="https://euraxess.ec.europa.eu/jobs" target="_blank" rel="noreferrer">Explore opportunities ↗</a></div><div className="opportunity-list">{opportunities.map((o, i) => <a className="opportunity-item" href={o.url} target="_blank" rel="noreferrer" key={o.title}><span className="op-num">0{i + 1}</span><span className="op-text"><small>{o.type}</small><b>{o.title}</b><em>{o.detail}</em></span><span className="op-arrow">↗</span></a>)}</div></div></section>

      <ResourceSection id="courses" number="02" title="Courses & professional training" description="A curated directory of institutional learning platforms, technical courses and professional development." resources={domainResources.courses} />
      <ResourceSection id="technology" number="04" title="Technologies & emerging innovation" description="Earth observation, environmental intelligence, sensing, computational forecasting and emerging engineering technologies." resources={domainResources.technology} />
      <ResourceSection id="software" number="05" title="Scientific software & open tools" description="A practical starting point for geospatial analysis, hazard modelling, impact assessment and scientific computing." resources={domainResources.software} />
      <ResourceSection id="systems" number="06" title="Systems thinking & methods" description="Methods and communities for complexity, causal reasoning, Bayesian inference, networks and decision analysis." resources={domainResources.systems} />
      <ResourceSection id="frontiers" number="07" title="Edges of science & frontier research" description="Emerging directions and open research areas at the intersection of hazards, climate, AI and complex systems." resources={domainResources.frontiers} />
      <ResourceSection id="articles" number="08" title="Articles, papers & scholarly discovery" description="Research discovery services, preprint repositories, open-access journals and reusable research outputs." resources={domainResources.articles} />
      <ResourceSection id="social" number="09" title="Science & professional communities" description="Institutional channels and communities for following scientific discussions, announcements and knowledge exchange." resources={domainResources.social} />

      <section id="social-feed" className="section wrap">
        <div className="section-head"><div><div className="eyebrow">SOCIAL INTELLIGENCE · CONNECTED CHANNELS</div><h2>{isFa ? "محتوای گزینش‌شده شبکه‌های اجتماعی" : "Curated social-media intelligence"}</h2><p>{isFa ? "گزیده‌ای از مطالب منتشرشده در کانال‌های متصل، با پیوند مستقیم به منبع اصلی." : "Curated posts from your connected professional channels, with original-source links and transparent provenance."}</p></div><span className="source-count">{socialData.items.length} CURATED POSTS · MANUAL SNAPSHOT</span></div>
        <div className="feed-grid">{socialData.items.map((item) => <a className="feed-card" href={item.url} target="_blank" rel="noreferrer" key={item.id}>
          {item.media?.thumbnail && <img src={item.media.thumbnail} alt="" style={{width:"100%",aspectRatio:"16 / 9",objectFit:"cover",borderRadius:"12px",marginBottom:"14px"}} loading="lazy"/>}
          <div className="feed-meta"><span>{item.platform} · {item.author}</span><span>{new Date(item.publishedAt).toLocaleDateString(isFa ? "fa-IR" : "en-GB")}</span></div>
          <h3>{item.title}</h3><p>{item.summary}</p>
          <div className="tag-row">{item.topics.map((tag)=><span key={tag}>{tag}</span>)}</div>
          <div className="feed-source">ORIGINAL POST · {item.source} <b>↗</b></div>
        </a>)}</div>
        <p className="editorial-note"><b>Feed provenance:</b> {socialData.note} This is not a live LinkedIn integration or an automatic feed. Posts are summarized for discovery; the original publication remains authoritative. {socialData.items.map((item)=><span key={item.id}> {item.verification}</span>)} <a href="./social-intelligence/" style={{color:"var(--teal)",fontWeight:700}}>View integration status and data-governance plan ↗</a></p>
      </section>

      <section id="news" className="section wrap">
        <div className="section-head"><div><div className="eyebrow">03 — SIGNALS & UPDATES</div><h2>{isFa ? "جریان دانش و به‌روزرسانی‌ها" : "Signals worth following"}</h2><p>{isFa ? "پیوند به جریان‌های رسمی اخبار، هشدارها و پژوهش‌های جدید." : "A source-led starting point for disaster alerts, scientific updates and emerging evidence."}</p></div><a className="text-link" href="https://www.gdacs.org/" target="_blank" rel="noreferrer">Open global alerts ↗</a></div>
        <div className="feed-grid">{feedCards.map((f, i) => <a className="feed-card" href={f.url} target="_blank" rel="noreferrer" key={f.title}><div className="feed-meta"><span>{f.category}</span><span>0{i + 1}</span></div><h3>{f.title}</h3><p>{f.detail}</p><div className="feed-source">SOURCE: {f.source} <b>↗</b></div></a>)}</div>
        <p className="editorial-note"><b>Editorial integrity:</b> The scheduled workflow refreshes official disaster alerts and relevant research preprints. Each card links to its original source; preprints are not presented as peer-reviewed publications.</p>
      </section>

      <section id="knowledge" className="impact-section"><div id="impact"></div><div className="wrap"><div className="eyebrow light">04 — KNOWLEDGE TO IMPACT</div><h2>{isFa ? "از دانش تا اثرگذاری قابل سنجش" : "From knowledge to measurable impact."}</h2><p className="impact-intro">{isFa ? "هدف نهایی، تبدیل شواهد علمی به تصمیم‌های بهتر و کاهش قابل سنجش خطرپذیری است." : "The platform connects scientific understanding to decisions, implementation and measurable outcomes."}</p><div className="impact-flow">{pillars.map((p, i) => <div className="impact-step" key={p[0]}><span>0{i + 1}</span><b>{isFa ? ["دانش","علم و فناوری","سیستم‌ها و برنامه‌ریزی","اثرگذاری"][i] : p[0]}</b><small>{p[1]}</small>{i < pillars.length - 1 && <i>→</i>}</div>)}</div></div></section>

      <section id="sources" className="section wrap">
        <div className="section-head"><div><div className="eyebrow">05 — TRUSTED KNOWLEDGE NETWORK</div><h2>{isFa ? "شبکه منابع علمی و تخصصی" : "Start with trusted sources."}</h2><p>{isFa ? "منابع رسمی و پایگاه‌های معتبر برای پیگیری اخبار، داده‌ها، مقالات و فرصت‌ها." : "Institutional, scientific and open-data resources selected for relevance and provenance."}</p></div><span className="source-count">16 SOURCES</span></div>
        <div className="source-grid">{sources.slice(0, showAllSources ? sources.length : 8).map((s) => <a href={s.url} target="_blank" rel="noreferrer" className="source-item" key={s.name}><span className="source-mark">{s.name.slice(0, 1)}</span><span><b>{s.name}</b><small>{s.area}</small></span><em>↗</em></a>)}</div><button className="more-button" onClick={() => setShowAllSources(!showAllSources)}>{showAllSources ? "Show fewer sources" : "Explore all sources"} ↗</button>
      </section>

      <section className="newsletter"><div className="wrap newsletter-inner"><div><div className="eyebrow light">MHRP INTELLIGENCE BRIEFING</div><h2>Stay informed. Think systemically.</h2><p>Daily monitoring is designed around source verification, update timestamps and transparent editorial standards.</p></div><a className="button light-button" href="https://github.com/m-amin-saleh-ahmadi/MHRP" target="_blank" rel="noreferrer">Follow project development ↗</a></div></section>

      <footer className="footer wrap"><div className="footer-brand"><span className="brand-mark">M</span><span><b>MHRP</b><small>KNOWLEDGE · SCIENCE · SYSTEMS · IMPACTS</small></span></div><div className="footer-links"><a href="#domains">Domains</a><a href="#opportunities">Opportunities</a><a href="#sources">Sources</a><a href="./privacy/">Privacy Policy</a><a href="./intelligence-systems-workbench.html">Systems Workbench</a><a href="./advanced-resilience-lab.html">Advanced Resilience Lab</a><a href="./engineering-calculators.html">Engineering Calculators</a><a href="./social-intelligence/">Social Intelligence</a><a href="https://github.com/m-amin-saleh-ahmadi/MHRP" target="_blank" rel="noreferrer">GitHub ↗</a></div><p>© {new Date().getFullYear()} MHRP · Multi-Hazard Risk Planning. An independent knowledge platform.</p></footer>
    </main>
  );
}
