'use client';

import { useMemo, useState } from "react";
import latestData from "../data/latest.json";
import socialData from "../data/social.json";

const sections = [
  { id: "news", icon: "◉", title: "News & Events", fa: "اخبار و رویدادها", desc: "Disasters, climate extremes, global policy, institutional developments and emerging risks.", tags: ["Disaster updates", "Climate", "Policy"], count: "Live sources" },
  { id: "courses", icon: "▤", title: "Courses & Training", fa: "دوره‌ها و آموزش", desc: "Professional courses, MOOCs, workshops, webinars, summer schools and certifications.", tags: ["Online courses", "Certificates", "Webinars"], count: "Learning" },
  { id: "academic", icon: "⌂", title: "Academic Opportunities", fa: "فرصت‌های دانشگاهی", desc: "Funded PhD and MSc positions, postdoctoral fellowships, grants and research collaborations.", tags: ["PhD", "Scholarships", "Postdoc"], count: "Opportunities" },
  { id: "technology", icon: "⌘", title: "Technologies", fa: "فناوری‌ها", desc: "AI, Earth observation, digital twins, sensor networks, data assimilation and early warning.", tags: ["AI / ML", "Digital twins", "Early warning"], count: "Innovation" },
  { id: "software", icon: "▧", title: "Software & Tools", fa: "نرم‌افزار و ابزارها", desc: "Open-source and commercial tools, APIs, datasets, modelling engines and reproducible workflows.", tags: ["GIS", "Modelling", "Open source"], count: "Toolbox" },
  { id: "systems", icon: "⌘", title: "Systems Thinking", fa: "تفکر سیستمی", desc: "Complexity science, systems dynamics, causal inference, network science, foresight and governance.", tags: ["Complex systems", "Foresight", "Decision science"], count: "Methods" },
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
  { type: "Research & funding", title: "EURAXESS — Research jobs and funding", detail: "European research careers, fellowships and mobility opportunities.", url: "https://euraxess.ec.europa.eu/jobs" },
  { type: "PhD & postgraduate", title: "FindAPhD — Doctoral projects", detail: "Search doctoral projects by discipline, country and funding status.", url: "https://www.findaphd.com/" },
  { type: "Scholarships", title: "DAAD — Scholarships database", detail: "Study and research funding opportunities in Germany and internationally.", url: "https://www.daad.de/en/studying-in-germany/scholarships/" },
  { type: "International careers", title: "UN Careers", detail: "Professional, consultancy and internship opportunities across UN entities.", url: "https://careers.un.org/" }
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
        <nav className="nav"><a href="#domains">{isFa ? "حوزه‌ها" : "Explore"}</a><a href="#opportunities">{isFa ? "فرصت‌ها" : "Opportunities"}</a><a href="./intelligence/">{isFa ? "علم و فناوری" : "Research & Tech"}</a><a href="#sources">{isFa ? "منابع" : "Sources"}</a><a href="./social-intelligence/">{isFa ? "هوشمندی اجتماعی" : "Social intelligence"}</a><a href="#impact">{isFa ? "اثرگذاری" : "Impacts"}</a></nav>
        <button className="lang" onClick={() => setLanguage(isFa ? "en" : "fa")}>{isFa ? "EN" : "FA"} ↗</button>
      </header>

      <section className="hero wrap">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse"></span> GLOBAL KNOWLEDGE & IMPACTS HUB</div>
          <h1>{isFa ? <>دانش برای درک بهتر؛<br/><em>علم برای اثرگذاری بیشتر.</em></> : <>Knowledge to understand.<br/><em>Science to make an impact.</em></>}</h1>
          <p>{isFa ? "مرجع بین‌المللی دانش، پژوهش، فناوری و فرصت‌ها برای برنامه‌ریزی کاهش خطرپذیری مخاطرات چندگانه و توسعه تاب‌آور." : "An international intelligence platform connecting research, frontier science, technologies, opportunities and systems thinking to advance multi-hazard risk reduction and resilient development."}</p>
          <div className="hero-actions"><a className="button primary" href="#domains">{isFa ? "کاوش دانش" : "Explore knowledge"} <span>↗</span></a><a className="button secondary" href="#opportunities">{isFa ? "فرصت‌های تازه" : "Find opportunities"} <span>→</span></a></div>
          <div className="hero-meta"><span>01 / KNOWLEDGE</span><span>02 / SYSTEMS</span><span>03 / IMPACTS</span></div>
        </div>
        <div className="hero-visual">
          <div className="orbital orbit-a"></div><div className="orbital orbit-b"></div><div className="orbital orbit-c"></div>
          <div className="earth"><div className="earth-grid"></div><div className="earth-core"></div><span className="earth-label label-one">RISK</span><span className="earth-label label-two">DATA</span><span className="earth-label label-three">RESILIENCE</span></div>
          <div className="visual-caption"><span className="live-dot"></span> CONNECTING KNOWLEDGE TO ACTION</div>
        </div>
      </section>

      <section className="ticker"><div className="ticker-inner"><span>NEWS & EVENTS</span><i>✳</i><span>ACADEMIC OPPORTUNITIES</span><i>✳</i><span>FRONTIER SCIENCE</span><i>✳</i><span>SYSTEMS THINKING</span><i>✳</i><span>KNOWLEDGE & IMPACTS</span><i>✳</i><span>TECHNOLOGY & TOOLS</span></div></section>

      <section id="domains" className="section wrap">
        <div className="section-head"><div><div className="eyebrow">01 — EXPLORE THE KNOWLEDGE LANDSCAPE</div><h2>{isFa ? "حوزه‌های دانشی" : "Explore the domains"}</h2><p>{isFa ? "یک ساختار یکپارچه برای دانش، فرصت‌ها، فناوری و اثرگذاری." : "A structured gateway to research, opportunities, technologies and real-world outcomes."}</p></div><div className="section-number">10 <small>DOMAINS</small></div></div>
        <div className="filters"><div className="search"><span>⌕</span><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={isFa ? "جست‌وجو در حوزه‌ها..." : "Search knowledge domains..."} /></div><div className="filter-tabs"><button className={active === "all" ? "selected" : ""} onClick={() => setActive("all")}>{isFa ? "همه" : "All"}</button><button className={active === "academic" ? "selected" : ""} onClick={() => setActive("academic")}>Academic</button><button className={active === "technology" ? "selected" : ""} onClick={() => setActive("technology")}>Technology</button><button className={active === "knowledge" ? "selected" : ""} onClick={() => setActive("knowledge")}>Impacts</button></div></div>
        <div className="domain-grid">{visibleSections.map((s, i) => <a href={"#" + s.id} className="domain-card" key={s.id}><div className="card-top"><span className="card-icon">{s.icon}</span><span className="card-index">0{i + 1}</span></div><h3>{isFa ? s.fa : s.title}</h3><p>{s.desc}</p><div className="tag-row">{s.tags.map((t) => <span key={t}>{t}</span>)}</div><div className="card-foot"><span>{s.count}</span><b>↗</b></div></a>)}</div>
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

      <footer className="footer wrap"><div className="footer-brand"><span className="brand-mark">M</span><span><b>MHRP</b><small>KNOWLEDGE · SCIENCE · SYSTEMS · IMPACTS</small></span></div><div className="footer-links"><a href="#domains">Domains</a><a href="#opportunities">Opportunities</a><a href="#sources">Sources</a><a href="./privacy/">Privacy Policy</a><a href="./social-intelligence/">Social Intelligence</a><a href="https://github.com/m-amin-saleh-ahmadi/MHRP" target="_blank" rel="noreferrer">GitHub ↗</a></div><p>© {new Date().getFullYear()} MHRP · Multi-Hazard Risk Planning. An independent knowledge platform.</p></footer>
    </main>
  );
}
