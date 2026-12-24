'use client';

import { useEffect, useMemo, useState } from "react";

const resources = [
  {id:"flood",type:"Hazard",name:"Flood & fluvial inundation",domain:"Hydrometeorological",methods:"HEC-RAS · LISFLOOD-FP · rainfall-runoff · hydraulic modelling",detail:"Riverine, flash, pluvial and coastal flooding; depth, velocity, duration, arrival time and disruption.",url:"https://www.floodmap.net/"},
  {id:"drought",type:"Hazard",name:"Drought & water scarcity",domain:"Hydroclimatic",methods:"SPI · SPEI · soil-moisture anomalies · water balance",detail:"Meteorological, agricultural and hydrological drought, persistence, propagation and water-system stress.",url:"https://droughtmonitor.unl.edu/"},
  {id:"heat",type:"Hazard",name:"Extreme heat & heatwaves",domain:"Climatic",methods:"Heat index · WBGT · UTCI · exposure modelling",detail:"Heat hazard, urban heat islands, population exposure, health vulnerability and compound heat–drought events.",url:"https://climate.copernicus.eu/climate-indicators/heat-stress"},
  {id:"wildfire",type:"Hazard",name:"Wildfire & smoke",domain:"Environmental",methods:"Fire-weather indices · burn severity · smoke transport",detail:"Ignition context, fire weather, spread, burned area, smoke exposure and cascading impacts on infrastructure.",url:"https://firms.modaps.eosdis.nasa.gov/"},
  {id:"earthquake",type:"Hazard",name:"Earthquake & ground failure",domain:"Geophysical",methods:"PSHA · DSHA · fragility curves · liquefaction analysis",detail:"Seismic hazard, shaking intensity, site effects, liquefaction, landslides and infrastructure damage.",url:"https://www.globalquakemodel.org/openquake"},
  {id:"landslide",type:"Hazard",name:"Landslide & slope instability",domain:"Geological / hydro-meteorological",methods:"Susceptibility · stability analysis · rainfall thresholds · InSAR",detail:"Shallow and deep-seated failures, rainfall-triggered landslides, runout and exposure of settlements and lifelines.",url:"https://www.landslides.org/"},
  {id:"coastal",type:"Hazard",name:"Coastal flood, surge & sea-level rise",domain:"Coastal / climatic",methods:"Storm-surge modelling · wave setup · coastal DEM",detail:"Tidal flooding, storm surge, wave impacts, erosion and sea-level-rise scenarios.",url:"https://sealevel.nasa.gov/"},
  {id:"volcano",type:"Hazard",name:"Volcanic hazards",domain:"Geophysical",methods:"Ash dispersion · lava-flow modelling · scenario analysis",detail:"Ash fall, lava, pyroclastic density currents, lahars and disruption to aviation and critical services.",url:"https://www.usgs.gov/programs/VHP"},
  {id:"compound",type:"Hazard",name:"Compound & cascading events",domain:"Multi-hazard",methods:"Event trees · Bayesian networks · copulas · network models",detail:"Concurrent or sequential drivers, dependencies, domino effects, critical-infrastructure interdependencies and systemic risk.",url:"https://www.ipcc.ch/report/ar6/wg1/"},
  {id:"exposure",type:"Method",name:"Exposure & vulnerability assessment",domain:"Risk analysis",methods:"Asset inventories · dasymetric mapping · vulnerability functions",detail:"People, buildings, infrastructure, livelihoods and ecosystem exposure; physical, social and institutional vulnerability.",url:"https://www.undrr.org/terminology"},
  {id:"prob",type:"Method",name:"Probabilistic risk & uncertainty",domain:"Quantitative methods",methods:"Monte Carlo · Bayesian inference · sensitivity analysis · UQ",detail:"Hazard frequency, conditional intensity, vulnerability, loss exceedance, confidence intervals and epistemic uncertainty.",url:"https://www.globalquakemodel.org/openquake"},
  {id:"pinn",type:"Method",name:"Physics-informed machine learning",domain:"AI / computational science",methods:"PINNs · neural operators · differentiable solvers",detail:"Embed governing equations and boundary conditions in learning systems; assess stability, identifiability and generalisation.",url:"https://arxiv.org/search/?query=physics-informed+neural+networks&searchtype=all"},
  {id:"assimilation",type:"Method",name:"Data assimilation & sensor fusion",domain:"Monitoring / modelling",methods:"EnKF · variational methods · Kalman filters · Bayesian fusion",detail:"Integrate observations with dynamic models; quantify observation error, representativeness and update frequency.",url:"https://www.ecmwf.int/en/research/data-assimilation"},
  {id:"remote",type:"Method",name:"Earth observation & change detection",domain:"Geospatial",methods:"SAR · InSAR · optical indices · time-series analysis",detail:"Satellite-derived flood extent, deformation, burn severity, land-cover change and post-event damage evidence.",url:"https://www.earthdata.nasa.gov/"},
  {id:"network",type:"Method",name:"Infrastructure network resilience",domain:"Systems engineering",methods:"Graph theory · flow analysis · fragility · restoration models",detail:"Model dependencies among power, water, transport, telecom and health services; identify critical nodes and recovery pathways.",url:"https://www.nist.gov/community-resilience"},
  {id:"foresight",type:"Method",name:"Foresight & scenario planning",domain:"Decision science",methods:"Scenario analysis · stress testing · robust decision-making",detail:"Explore plausible futures, deep uncertainty, adaptation pathways and decisions robust across multiple scenarios.",url:"https://www.oecd.org/strategic-foresight/"},
  {id:"qgis",type:"Software",name:"QGIS",domain:"GIS",methods:"Desktop GIS · cartography · geoprocessing",detail:"Open-source geographic information system for spatial analysis, mapping and reproducible project workflows.",url:"https://qgis.org/"},
  {id:"grass",type:"Software",name:"GRASS GIS",domain:"GIS / modelling",methods:"Raster · vector · terrain · hydrology",detail:"Advanced geospatial analysis, terrain processing, hydrological modelling and large-scale raster workflows.",url:"https://grass.osgeo.org/"},
  {id:"postgis",type:"Software",name:"PostGIS",domain:"Spatial data infrastructure",methods:"Spatial SQL · indexing · raster/vector",detail:"Spatial database extension for PostgreSQL, supporting interoperable geospatial data services.",url:"https://postgis.net/"},
  {id:"geoserver",type:"Software",name:"GeoServer",domain:"Geospatial services",methods:"OGC API · WMS · WFS · WMTS",detail:"Publish geospatial data through open standards and connect analytical layers to web mapping clients.",url:"https://geoserver.org/"},
  {id:"cesium",type:"Software",name:"CesiumJS & 3D Tiles",domain:"3D geospatial",methods:"Globe · terrain · 3D city models",detail:"Web-based 3D geospatial visualisation for terrain, buildings, infrastructure and digital-twin scenes.",url:"https://cesium.com/platform/cesiumjs/"},
  {id:"maplibre",type:"Software",name:"MapLibre GL JS",domain:"Web mapping",methods:"Vector tiles · interactive maps · WebGL",detail:"Open-source vector map rendering for responsive, data-rich geospatial applications.",url:"https://maplibre.org/"},
  {id:"openquake",type:"Software",name:"OpenQuake Engine",domain:"Seismic risk",methods:"PSHA · event-based risk · loss modelling",detail:"Open-source platform for seismic hazard and risk calculations maintained by the Global Earthquake Model Foundation.",url:"https://www.globalquakemodel.org/openquake"},
  {id:"climada",type:"Software",name:"CLIMADA",domain:"Climate risk",methods:"Hazard · exposure · impact functions",detail:"Open-source probabilistic climate-risk and impact-modelling framework.",url:"https://climada-python.readthedocs.io/"},
  {id:"lisflood",type:"Software",name:"LISFLOOD-FP",domain:"Flood modelling",methods:"2D hydraulic inundation",detail:"Numerical flood inundation model used in research on river, coastal and urban flood dynamics.",url:"https://www.birmingham.ac.uk/research/activity/water-sciences/research/lisflood"},
  {id:"pytorch",type:"Software",name:"PyTorch",domain:"Machine learning",methods:"Deep learning · autodiff · GPU",detail:"Open-source machine-learning framework for model development and scientific computing.",url:"https://pytorch.org/"},
  {id:"physicsnemo",type:"Software",name:"NVIDIA PhysicsNeMo",domain:"Scientific ML",methods:"PINNs · neural operators · physics ML",detail:"Framework for physics-informed machine learning and surrogate modelling; review individual component licences and hardware requirements.",url:"https://developer.nvidia.com/physicsnemo"},
  {id:"earthdata",type:"Data",name:"NASA Earthdata",domain:"Earth observation",methods:"Satellite · airborne · in-situ data",detail:"Discovery and access to NASA Earth science data products and services.",url:"https://www.earthdata.nasa.gov/"},
  {id:"copernicus",type:"Data",name:"Copernicus Data Space Ecosystem",domain:"Earth observation",methods:"Sentinel imagery · APIs · browser",detail:"Access Sentinel satellite data and processing services for land, ocean and atmospheric applications.",url:"https://dataspace.copernicus.eu/"},
  {id:"firmsdata",type:"Data",name:"NASA FIRMS",domain:"Active fire",methods:"MODIS · VIIRS · active fire alerts",detail:"Near-real-time active fire detections and archive products; understand detection limits and confidence attributes.",url:"https://firms.modaps.eosdis.nasa.gov/"},
  {id:"eonet",type:"Data",name:"NASA EONET",domain:"Event metadata",methods:"Open event API · curated event feeds",detail:"Curated metadata for natural events with links to relevant sources and imagery; not an authoritative warning service.",url:"https://eonet.gsfc.nasa.gov/"},
  {id:"usgs",type:"Data",name:"USGS Earthquake Catalog",domain:"Seismic observations",methods:"FDSN · GeoJSON · event feeds",detail:"Earthquake event catalogue and programmatic feeds with magnitude, location and event metadata.",url:"https://earthquake.usgs.gov/earthquakes/feed/v1.0/"},
  {id:"emdat",type:"Data",name:"EM-DAT",domain:"Disaster impacts",methods:"Disaster occurrence · human and economic impacts",detail:"Global disaster database for disaster occurrence and impacts; review inclusion criteria, coverage and reporting limitations.",url:"https://www.emdat.be/"},
  {id:"worldpop",type:"Data",name:"WorldPop",domain:"Population exposure",methods:"Gridded population · demographic surfaces",detail:"Open spatial demographic datasets for population distribution and exposure analysis.",url:"https://www.worldpop.org/"},
  {id:"gebco",type:"Data",name:"GEBCO",domain:"Bathymetry",methods:"Global terrain and seafloor grids",detail:"Global bathymetric data useful for coastal and ocean-related hazard context.",url:"https://www.gebco.net/"},
  {id:"stac",type:"Standard",name:"STAC",domain:"Data interoperability",methods:"SpatioTemporal Asset Catalog",detail:"Specification for describing and discovering geospatial assets across time and collections.",url:"https://stacspec.org/"},
  {id:"sensorthings",type:"Standard",name:"OGC SensorThings API",domain:"Sensor interoperability",methods:"Observations · Things · Datastreams",detail:"Open standard for interoperable IoT device and observation data exchange.",url:"https://www.ogc.org/standard/sensorthings/"},
  {id:"ogcapi",type:"Standard",name:"OGC API family",domain:"Geospatial interoperability",methods:"Features · Tiles · Processes · Maps",detail:"Modern web APIs for accessing and processing geospatial information using open standards.",url:"https://ogcapi.ogc.org/"},
  {id:"ifc",type:"Standard",name:"buildingSMART IFC",domain:"Built environment",methods:"BIM · asset information · exchange",detail:"Open data schema for exchanging built-asset and infrastructure information across software.",url:"https://www.buildingsmart.org/standards/bsi-standards/industry-foundation-classes/"},
  {id:"sendai",type:"Framework",name:"Sendai Framework 2015–2030",domain:"Global DRR policy",methods:"Four priorities · seven global targets",detail:"Global framework for understanding risk, strengthening governance, investing in resilience and enhancing preparedness.",url:"https://www.undrr.org/implementing-sendai-framework/what-sendai-framework"},
  {id:"terminology",type:"Framework",name:"UNDRR terminology",domain:"Risk concepts",methods:"Hazard · exposure · vulnerability · capacity",detail:"Common definitions for consistent risk communication, assessment and policy.",url:"https://www.undrr.org/terminology"},
  {id:"ipcc",type:"Framework",name:"IPCC AR6",domain:"Climate risk evidence",methods:"Climate hazards · impacts · adaptation",detail:"Assessment of climate science, impacts, vulnerability and adaptation; distinguish assessed evidence from local operational forecasts.",url:"https://www.ipcc.ch/assessment-report/ar6/"},
  {id:"copernicus-ems",type:"Application",name:"Copernicus Emergency Management Service",domain:"Emergency mapping",methods:"Rapid mapping · risk & recovery mapping",detail:"Satellite-based geospatial information for emergency response and disaster risk management.",url:"https://emergency.copernicus.eu/"},
  {id:"gdacs",type:"Application",name:"GDACS",domain:"Global disaster coordination",methods:"Alerts · impact estimates · coordination",detail:"Global Disaster Alert and Coordination System supports information sharing for major disasters; alerts are not a substitute for national authorities.",url:"https://www.gdacs.org/"},
  {id:"reliefweb",type:"Application",name:"ReliefWeb",domain:"Humanitarian information",methods:"Situation reports · maps · updates",detail:"Humanitarian information service for reports, maps and operational updates.",url:"https://reliefweb.int/"}
];

const filters = ["All", "Hazard", "Method", "Software", "Data", "Standard", "Framework", "Application"];

export default function ScientificLibrary() {
  useEffect(() => {
    const css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = "https://m-amin-saleh-ahmadi.github.io/assets/css/science-api-hub.css";
    document.head.appendChild(css);
    const script = document.createElement("script");
    script.src = "https://m-amin-saleh-ahmadi.github.io/assets/js/science-api-hub.js";
    script.defer = true;
    document.body.appendChild(script);
    return () => { css.remove(); script.remove(); };
  }, []);

  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [domain, setDomain] = useState("All");
  const domains = useMemo(() => ["All", ...new Set(resources.map((item) => item.domain))].sort((a,b) => a === "All" ? -1 : b === "All" ? 1 : a.localeCompare(b)), []);
  const visible = useMemo(() => resources.filter((item) => {
    const text = [item.name,item.type,item.domain,item.methods,item.detail].join(" ").toLowerCase();
    return (filter === "All" || item.type === filter) && (domain === "All" || item.domain === domain) && text.includes(query.toLowerCase());
  }), [query,filter,domain]);
  const counts = useMemo(() => filters.slice(1).map((type) => ({type,count:resources.filter((r)=>r.type===type).length})), []);

  return <main className="library-page">
    <div className="library-top"><a href="../" className="library-brand"><span className="library-mark">M</span><span><b>MHRP</b><small>SCIENTIFIC KNOWLEDGE SYSTEM</small></span></a><nav><a href="../">Home</a><a href="../intelligence/">Research & Technology</a><a href="../learning/">Learning Academy</a></nav></div>
    <section className="library-hero">
      <div className="library-kicker">MHRP / KNOWLEDGE GRAPH / RESOURCE INDEX</div>
      <h1>Scientific Library<span>.</span></h1>
      <p>A structured, searchable reference connecting multi-hazard science, analytical methods, geospatial data, computational tools, interoperability standards and operational decision systems.</p>
      <div className="library-stats"><div><b>{resources.length}</b><small>CURATED RESOURCES</small></div><div><b>8</b><small>RESOURCE CLASSES</small></div><div><b>Global</b><small>OPEN KNOWLEDGE SCOPE</small></div></div>
    </section>
    <section className="library-workbench">
      <div className="library-section-head"><div><span>01 / EXPLORE THE KNOWLEDGE BASE</span><h2>Find a resource</h2></div><p>Search across hazard types, methods, platforms, datasets and standards.</p></div>
      <div className="library-controls"><label className="library-search"><span>⌕</span><input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Search: flood, PINN, InSAR, STAC, OpenQuake…" aria-label="Search scientific resources"/></label><label className="library-domain">Domain<select value={domain} onChange={(e)=>setDomain(e.target.value)}>{domains.map((d)=><option key={d}>{d}</option>)}</select></label><button className="library-reset" onClick={()=>{setQuery("");setFilter("All");setDomain("All");}}>Reset filters ↺</button></div>
      <div className="library-filters" role="group" aria-label="Resource type filter">{filters.map((f)=><button key={f} onClick={()=>setFilter(f)} className={filter===f?"active":""}>{f}<small>{f==="All"?resources.length:resources.filter((r)=>r.type===f).length}</small></button>)}</div>
      <div className="library-results-head"><b>{visible.length} resources found</b><span>Curated links · verify versions, licences and data terms at source</span></div>
      <div className="library-grid">{visible.map((item,index)=><article className="library-card" key={item.id}><div className="library-card-meta"><span>{item.type}</span><small>{String(index+1).padStart(2,"0")}</small></div><h3>{item.name}</h3><div className="library-domain-tag">{item.domain}</div><p>{item.detail}</p><div className="library-methods"><b>METHODS / CAPABILITIES</b><span>{item.methods}</span></div><a href={item.url} target="_blank" rel="noreferrer">Open official resource <span>↗</span></a></article>)}</div>
      {visible.length===0&&<div className="library-empty"><b>No matching resources</b><span>Try a broader keyword or reset the filters.</span></div>}
    </section>
    <section className="library-literature">
      <div className="library-section-head"><div><span>02 / PEER-REVIEWED EVIDENCE</span><h2>Foundational multi-hazard research</h2></div><p>Selected journal articles and global frameworks underpinning hazard interactions, cascading risk and risk-informed planning.</p></div>
      <div className="library-literature-grid">
        {[
          {year:"2014 · Reviews of Geophysics",title:"Reviewing and visualizing the interactions of natural hazards",authors:"Gill & Malamud",detail:"A synthesis of 21 natural hazards and 90 documented interaction relationships; useful for building hazard-interaction taxonomies.",doi:"https://doi.org/10.1002/2013RG000445"},
          {year:"2016 · Earth System Dynamics · Open access",title:"Hazard interactions and interaction networks (cascades) within multi-hazard methodologies",authors:"Gill & Malamud",detail:"Framework for triggering, probability-increase and catalysis/impedance relationships, with interaction matrices and process-flow diagrams.",doi:"https://doi.org/10.5194/esd-7-659-2016"},
          {year:"2019 · Earth-Science Reviews",title:"A review of quantification methodologies for multi-hazard interrelationships",authors:"Tilloy, Malamud, Winter & Joly-Laugel",detail:"Critical review of quantitative approaches for interrelationships across 14 natural hazards.",doi:"https://doi.org/10.1016/j.earscirev.2019.102881"},
          {year:"2019 · Journal of Computational Physics",title:"Physics-informed neural networks",authors:"Raissi, Perdikaris & Karniadakis",detail:"Foundational PINN formulation combining data with governing equations for forward and inverse PDE problems.",doi:"https://doi.org/10.1016/j.jcp.2018.10.045"},
          {year:"2015–2030 · Global framework",title:"Sendai Framework for Disaster Risk Reduction",authors:"UNDRR",detail:"Global policy framework organised around understanding risk, governance, resilience investment and preparedness/Build Back Better.",doi:"https://www.undrr.org/publication/sendai-framework-disaster-risk-reduction-2015-2030"},
          {year:"2022 · IPCC AR6 WGII",title:"Impacts, Adaptation and Vulnerability",authors:"IPCC",detail:"Assessment of climate impacts, vulnerability, adaptation and interacting risks for human and natural systems.",doi:"https://www.ipcc.ch/report/ar6/wg2/"}
        ].map((paper)=> <article className="library-paper" key={paper.doi}>
          <div className="library-paper-meta">{paper.year}</div><h3>{paper.title}</h3><div className="library-paper-authors">{paper.authors}</div><p>{paper.detail}</p><a href={paper.doi} target="_blank" rel="noreferrer">Publisher / official source <span>↗</span></a>
        </article>)}
      </div>
      <div className="library-literature-note"><b>Evidence protocol:</b> distinguish peer-reviewed journal articles, policy frameworks, preprints and operational feeds. Record DOI, publication status, version, access date, licence and any corrections or retractions. A citation is not proof that a dataset or model is suitable for a local operational decision.</div>
    </section>
    <section className="library-architecture">
      <div className="library-section-head"><div><span>02 / INTEGRATION LOGIC</span><h2>From observation to decision</h2></div><p>A practical architecture for traceable multi-hazard risk intelligence.</p></div>
      <div className="library-flow">{[["01","Observe","EO · in-situ sensors · administrative data"],["02","Harmonise","STAC · OGC APIs · SensorThings · IFC"],["03","Model","Physics · statistics · ML · networks"],["04","Quantify","Probability · uncertainty · scenarios"],["05","Visualise","GIS · 3D · digital twins · dashboards"],["06","Decide","Early warning · investment · planning"]].map((s)=><div key={s[0]}><small>{s[0]}</small><b>{s[1]}</b><span>{s[2]}</span></div>)}</div>
      <div className="library-caveat"><b>Scientific integrity:</b> This is a curated discovery index, not a live warning system or a guarantee of dataset fitness. Before operational use, check provenance, spatial and temporal resolution, coordinate reference system, licence, update latency, uncertainty, geographic coverage and validation evidence. Treat AI outputs as decision support subject to independent evaluation.</div>
    </section>
    <section className="masa-api-lab" aria-label="Multi-hazard live data API lab">
      <div className="api-kicker">M.A.S.A. · DATA INTEROPERABILITY</div>
      <h2>Multi-Hazard Live Data API Lab</h2>
      <p className="api-intro">User-triggered public data retrieval for seismic catalogues, near-Earth-object close approaches, biodiversity observations and public-attention time series. No API keys or uploaded datasets are required for these demonstration queries.</p>
      <div className="masa-api-grid">
        <article className="masa-api-card" data-api-card><div className="masa-api-meta"><span>Seismic catalogue</span><span>Public API · no key</span></div><h3>USGS Earthquake Catalog</h3><p>GeoJSON events from the previous 30 days, magnitude ≥4.5, with event time, magnitude, location and depth.</p><a href="https://earthquake.usgs.gov/fdsnws/event/1/" target="_blank" rel="noopener noreferrer">Official API documentation ↗</a><br/><button type="button" data-api-run="usgs">Query USGS</button><pre className="masa-api-output" data-api-output aria-live="polite">No request yet. Select the button to retrieve live data.</pre></article>
        <article className="masa-api-card" data-api-card><div className="masa-api-meta"><span>Astronomical observations</span><span>Public API · no key</span></div><h3>NASA/JPL Close Approaches</h3><p>Near-Earth asteroid/comet close-approach data. Use a server-side or Python client with an application-specific User-Agent; browser JavaScript cannot set this required header.</p><a href="https://ssd-api.jpl.nasa.gov/doc/cad.html" target="_blank" rel="noopener noreferrer">Official API documentation ↗</a><br/><button type="button" data-api-run="nasa">NASA/JPL access guidance</button><pre className="masa-api-output" data-api-output aria-live="polite">No request yet. Select the button to retrieve live data.</pre></article>
        <article className="masa-api-card" data-api-card><div className="masa-api-meta"><span>Biodiversity records</span><span>Public API · no key</span></div><h3>GBIF Occurrence Search</h3><p>Aggregated georeferenced occurrence records for Iran (IR), grouped by month. This provides environmental context, not a population estimate.</p><a href="https://techdocs.gbif.org/en/openapi/v1/occurrence" target="_blank" rel="noopener noreferrer">Official API documentation ↗</a><br/><button type="button" data-api-run="gbif" data-country="IR">Query GBIF</button><pre className="masa-api-output" data-api-output aria-live="polite">No request yet. Select the button to retrieve live data.</pre></article>
        <article className="masa-api-card" data-api-card><div className="masa-api-meta"><span>Public attention</span><span>Public API · no key</span></div><h3>Wikimedia Pageviews</h3><p>Daily page views for Earthquake, Flood and Climate change articles over the previous 30 days; an information-attention proxy only.</p><a href="https://doc.wikimedia.org/generated-data-platform/aqs/analytics-api/" target="_blank" rel="noopener noreferrer">Official API documentation ↗</a><br/><button type="button" data-api-run="wikimedia">Query pageviews</button><pre className="masa-api-output" data-api-output aria-live="polite">No request yet. Select the button to retrieve live data.</pre></article>
      </div>
      <div className="masa-api-note"><b>Scientific interpretation:</b> These are observational records, not automatically validated model inputs. Close-approach distance is not impact probability; an earthquake catalogue is not an earthquake prediction; GBIF occurrence records are not population counts; pageviews do not measure hazard, exposure, risk or preparedness. Preserve provider, query parameters, retrieval time, units, CRS, licence, missingness and uncertainty; validate independently before operational decisions.</div>
    </section>
    <section className="masa-api-note" aria-label="Extended scientific API laboratory">
      <b>Extended Open Scientific API Laboratory</b>
      <p>Reproducible Python examples, live demonstrations, unit conversions, provenance controls and limitations for NASA/JPL, USGS, GBIF and Wikimedia.</p>
      <a href="https://m-amin-saleh-ahmadi.github.io/open-data-api-lab.html" target="_blank" rel="noopener noreferrer">Open the cross-platform API laboratory ↗</a>
    </section>
    <footer className="library-footer"><span>MHRP · MULTI-HAZARD RISK PLANNING</span><a href="../">Return to main platform ↑</a></footer>
  </main>;
}
