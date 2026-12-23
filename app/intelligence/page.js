'use client';

import { useMemo, useState } from "react";

const opportunities = [
  { status:"Closing soon", deadline:"31 Dec 2026", title:"TERRA-MED — 33 funded doctoral fellowships", place:"Spain & France · 12 universities/research centres", field:"Water–Land–Energy Nexus · environmental science · engineering · digital technologies", detail:"33 doctoral fellowships for September 2027, funded through Horizon Europe MSCA COFUND. Open to all nationalities subject to MSCA mobility and doctoral eligibility rules.", url:"https://www.iahr.org/index/detail/1302", note:"Check each doctoral project's eligibility and mobility rule before applying." },
  { status:"International funding route", deadline:"13 Jan 2027", title:"Loughborough i-Risk — AI-enabled flood and heat risk intelligence", place:"United Kingdom · Loughborough University", field:"AI · flood risk · extreme heat · climate resilience · urban inequality", detail:"3.5-year PhD starting October 2027. UKRI stipend listed as £21,805/year (2026/27). International applicants may receive a full international-fee waiver, but international awards are capped at 30% of this grant's studentships.", url:"https://www.lboro.ac.uk/study/postgraduate/research-degrees/phd-opportunities/unequal-climate-resilience/", note:"Funding is competitive; confirm the international fee-waiver arrangement directly with the university." },
  { status:"Fully funded · international eligible", deadline:"13 Jan 2027 · 13:00 UK", title:"UNRISK — Understanding Uncertainty to Reduce Climate Risks", place:"United Kingdom · Leeds, UCL, Exeter and partners", field:"Climate risk · uncertainty quantification · climate data science · decision science", detail:"A fully funded 3-year-9-month doctoral award covering stipend, university fees and residential training. The University of Leeds funding page explicitly lists international applicants as eligible. The project portal currently lists 39 projects and 18 funded places in this round.", url:"https://phd.leeds.ac.uk/funding/486-unrisk-doctoral-focal-award", note:"Check the project list and application instructions; only 18 funded studentships are available in this call." },
  { status:"Fully funded · international fee coverage to verify", deadline:"13 Jan 2027", title:"Loughborough i-Risk — Trustworthy agentic AI for surface-water flood warning", place:"United Kingdom · Loughborough University", field:"Agentic AI · LLMs · probabilistic flood forecasts · emergency decision support", detail:"3.5-year PhD combining GPU-accelerated HiPIMS flood modelling, impact knowledge bases, uncertainty-aware personalised guidance and human-in-the-loop oversight. Listed as fully funded for international candidates, with the UKRI international-fee waiver cap applying.", url:"https://www.lboro.ac.uk/study/postgraduate/research-degrees/phd-opportunities/trustworthy-agentic-ai/", note:"International fee waivers are competitive and capped at 30% of grant-funded studentships; confirm the position's status with the university." },
  { status:"Fully funded · multi-hazard", deadline:"See official project page", title:"Loughborough i-Risk — Multi-hazard risk to the Sellafield site", place:"United Kingdom · Loughborough University", field:"Multi-hazard risk · cascading hazards · infrastructure resilience · environmental risk", detail:"Doctoral project assessing multi-hazard risks to a nuclear decommissioning site from North Atlantic processes. The advertised project includes funded UK and international routes, subject to the i-Risk international-fee allocation.", url:"https://www.lboro.ac.uk/study/postgraduate/research-degrees/phd-opportunities/frozen-assets-multi-hazard-risk/", note:"Review the project-specific application instructions, reference IRISK-27-03 and international funding cap." },
  { status:"Fully funded · international eligibility to confirm", deadline:"31 Dec 2026 or until filled", title:"ADAPT-X — AI prediction and climate attribution of extreme events", place:"Spain · IGEO-CSIC / Complutense University of Madrid", field:"AI weather models · extreme events · climate attribution · atmospheric dynamics", detail:"Four-year fully funded PhD using AI-based weather prediction to study heatwaves, extreme precipitation, drought and severe storms. GPU resources and physics-based model benchmarking are described in the call.", url:"https://bernatj.github.io/assets/pdf/PhD_offer_ADAPTX.pdf", note:"The call states 31 December 2026 or until filled; confirm eligibility and application receipt immediately." },
  { status:"Graduate assistantships", deadline:"Contact supervisor", title:"Marquette University — AI and remote sensing for water resources", place:"United States · Milwaukee, Wisconsin", field:"AI · satellite remote sensing · water resources · environmental monitoring", detail:"Two fully funded MS/PhD research assistantships were advertised in December 2026. Project fit is strong for remote sensing and computational water research.", url:"https://www.egu.eu/ecs/careers/?category=16&employment_level=10&employment_type=&keywords=&limit=20&page=1&sector=10&sortby=-created_at", note:"Ask the PI to confirm stipend, tuition remission, start date, international eligibility and application deadline." },
  { status:"PhD vacancy", deadline:"Verify on vacancy page", title:"Aarhus University — Distributional Regression for Environmental Risk Prediction", place:"Denmark · Roskilde/Aarhus research environment", field:"Environmental risk · statistical learning · distributional regression", detail:"A doctoral project advertised in December 2026 focused on machine-learning-enhanced distributional modelling for environmental risk prediction.", url:"https://www.egu.eu/ecs/careers/?category=16&employment_level=10&employment_type=&keywords=&limit=20&page=1&sector=10&sortby=-created_at", note:"Open the current EGU listing and university vacancy for exact deadline, salary and eligibility." }
];

const papers = [
  { date:"30 Sep 2026", title:"A federated explainable AI architecture for multimodal disaster intelligence and response coordination", journal:"Frontiers in Environmental Science · Open access", relevance:"Federated data ingestion, multimodal disaster intelligence, inter-agency coordination and explainability.", url:"https://www.frontiersin.org/journals/environmental-science/articles/10.3389/fenvs.2026.1909192/full" },
  { date:"11 Sep 2026", title:"Data-Assimilation-Driven Geohazard Monitoring and Early Warning Along Railways: A Review and the PAD Framework", journal:"ISPRS International Journal of Geo-Information · Review", relevance:"Perception–Assimilation–Decision architecture; multi-source monitoring; physics–data dual-driven state updating.", url:"https://www.mdpi.com/2220-9964/15/9/416" },
  { date:"2026", title:"A physics-guided and interpretable machine learning framework for rapid flood inundation mapping", journal:"Journal of Hydrology", relevance:"SAR flood mapping, physically guided features, Random Forest and SHAP explainability. Validate reported performance in the full paper before operational use.", url:"https://www.sciencedirect.com/science/article/pii/S0022169426008449" },
  { date:"28 Apr 2026", title:"Multi-Temporal InSAR and Machine Learning for Geohazard Monitoring: A Systematic Review", journal:"Remote Sensing · Review", relevance:"InSAR time series, landslide monitoring, CNN/U-Net, LSTM/Transformer, PINNs, noise mitigation and model transferability.", url:"https://www.mdpi.com/2072-4292/18/9/1356" },
  { date:"20 Apr 2026", title:"A GeoAI-Driven and Decision-Oriented Methodology for Multi-Hazard Early Warning System Development", journal:"International Journal of Disaster Risk Science · Open access", relevance:"GeoAI and decision-oriented multi-hazard early warning system design.", url:"https://link.springer.com/article/10.1007/s13753-026-00715-z" },
  { date:"12 Jun 2026", title:"MAESTRO: large language model-enabled cross-agency coordination for natural disaster early warning", journal:"npj Artificial Intelligence · Open access", relevance:"Multi-agent coordination, forecast and impact integration, human oversight and auditable warning workflows.", url:"https://www.nature.com/articles/s44387-026-00124-z" }
];

const software = [
  { group:"GIS & geospatial infrastructure", items:[["QGIS","Desktop GIS and spatial analysis","https://qgis.org/"],["GRASS GIS","Raster, terrain, hydrology and geospatial modelling","https://grass.osgeo.org/"],["PostGIS","Spatial database and geospatial SQL","https://postgis.net/"],["GeoServer","Publish interoperable geospatial services","https://geoserver.org/"],["GDAL","Geospatial data translation and processing","https://gdal.org/"],["CesiumJS","3D globe, terrain and digital-twin visualization","https://cesium.com/platform/cesiumjs/"],["Leaflet","Lightweight interactive web mapping","https://leafletjs.com/"]] },
  { group:"Earth observation & remote sensing", items:[["ESA SNAP","Sentinel and Earth-observation processing","https://step.esa.int/main/toolboxes/snap/"],["Orfeo ToolBox","Remote-sensing image processing","https://www.orfeo-toolbox.org/"],["OpenDroneMap","Open-source drone image photogrammetry","https://www.opendronemap.org/"],["MintPy","InSAR time-series analysis","https://github.com/insarlab/MintPy"],["HyP3","Cloud-based SAR processing workflows","https://hyp3-docs.asf.alaska.edu/"],["STAC / pystac","Search and manage spatiotemporal asset catalogues","https://stacspec.org/"]] },
  { group:"Hazard, climate & impact modelling", items:[["OpenQuake","Seismic hazard and risk engine","https://www.globalquakemodel.org/openquake"],["CLIMADA","Open climate-risk and adaptation assessment","https://climada.ethz.ch/"],["InaSAFE","Impact scenario analysis for disaster planning","https://inasafe.org/"],["openLISEM","Integrated catchment and erosion/flood modelling","https://www.openlisem.org/"],["HEC-RAS","Hydraulic modelling; free software, not open source","https://www.hec.usace.army.mil/software/hec-ras/"],["HydroMT","Build and analyse hydrological models","https://deltares.github.io/hydromt/"]] },
  { group:"AI, uncertainty & scientific computing", items:[["PyTorch","Deep learning and scientific ML","https://pytorch.org/"],["DeepXDE","Physics-informed neural networks and operator learning","https://deepxde.readthedocs.io/"],["PyMC","Bayesian modelling and probabilistic inference","https://www.pymc.io/"],["SALib","Sensitivity and uncertainty analysis","https://salib.readthedocs.io/"],["xarray","N-dimensional labelled climate and Earth-science data","https://docs.xarray.dev/"],["Dask","Parallel and out-of-core scientific computing","https://www.dask.org/"],["NetworkX","Complex networks and cascading-system analysis","https://networkx.org/"]] }
];


const geospatialEngineering = [
  { group:"Rust GIS — language, libraries and applications", items:[
    ["GeoRust","Rust geospatial ecosystem: geometry, projections, spatial indexes and data formats","https://georust.org/"],
    ["RustGIS","Pure-Rust desktop and browser GIS; inspect project maturity and supported workflows","https://github.com/opengeos/rustgis"],
    ["geo","Geometric primitives and algorithms for Rust","https://github.com/georust/geo"],
    ["GeoZero","Zero-copy reading and writing of geospatial data formats","https://github.com/georust/geozero"],
    ["PROJ bindings","Coordinate reference systems and projections from Rust","https://github.com/georust/proj"],
    ["geoarrow-rs","GeoArrow implementation and columnar geospatial data in Rust","https://github.com/geoarrow/geoarrow-rs"],
    ["FlatGeobuf","Efficient binary encoding for streaming geospatial features","https://flatgeobuf.org/"]
  ]},
  { group:"GeoLibre — cloud-native open GIS", items:[
    ["GeoLibre Web","Browser-first GIS with local processing, desktop/mobile options and Jupyter workflows","https://geolibre.app/"],
    ["GeoLibre GitHub","Source code, issues, releases and contribution guide","https://github.com/opengeos/GeoLibre"],
    ["GeoLibre documentation","Supported data sources, formats, rendering engines and workflows","https://geolibre.app/getting-started/"],
    ["MapLibre GL JS","Open-source vector-map rendering engine","https://maplibre.org/"],
    ["deck.gl","Large-scale geospatial visualization and GPU-accelerated layers","https://deck.gl/"]
  ]},
  { group:"Cesium, 3D geospatial and globe engines", items:[
    ["CesiumJS","Open-source 3D globe and geospatial visualization engine","https://github.com/CesiumGS/cesium"],
    ["Cesium ion","3D geospatial tiling and hosted asset services; review service terms","https://cesium.com/ion/"],
    ["OGC 3D Tiles","Open standard for streaming massive heterogeneous 3D geospatial content","https://www.ogc.org/standard/3dtiles/"],
    ["3D Tiles specification","Specification, examples and implementation resources","https://github.com/CesiumGS/3d-tiles"],
    ["OpenStreetMap","Collaborative open geographic data foundation","https://www.openstreetmap.org/"]
  ]}
];

const nvidiaOpen = [
  ["NVIDIA PhysicsNeMo","Open-source Physics-AI / scientific ML for surrogate models, PDEs and engineering digital twins","https://github.com/NVIDIA/physicsnemo"],
  ["Earth2Studio","Open-source Python package for AI weather and climate workflows","https://github.com/NVIDIA/earth2studio"],
  ["NVIDIA Warp","GPU-accelerated simulation and computational physics in Python","https://github.com/NVIDIA/warp"],
  ["NVIDIA Modulus","Physics-ML framework; check current project status and migration guidance in NVIDIA documentation","https://github.com/NVIDIA/modulus"],
  ["OpenUSD","Open, extensible framework for 3D scene description and interoperability","https://openusd.org/"],
  ["Omniverse libraries","Simulation, rendering and scene libraries; distinguish open-source libraries from commercial platform components","https://developer.nvidia.com/omniverse"],
  ["Isaac Lab","Open-source framework for robot learning and simulation","https://github.com/isaac-sim/IsaacLab"],
  ["NVIDIA cuSpatial","GPU-accelerated spatial and trajectory analytics in RAPIDS","https://github.com/rapidsai/cuspatial"],
  ["RAPIDS","GPU-accelerated data science and analytics libraries","https://rapids.ai/"]
];

const openCadBim = [
  { group:"Open CAD, geometry kernels and engineering design", items:[
    ["FreeCAD","Parametric 3D CAD, assemblies, engineering design and BIM workflows","https://www.freecad.org/"],
    ["Open CASCADE Technology","Open-source C++ geometry kernel for B-rep, CAD exchange, visualization and CAE applications","https://occt3d.com/open-cascade-technology/"],
    ["OpenSCAD","Script-based solid 3D CAD for reproducible parametric models","https://openscad.org/"],
    ["SolveSpace","Parametric 2D/3D CAD and constraint-based modelling","https://solvespace.com/"],
    ["LibreCAD","Open-source 2D CAD drafting","https://librecad.org/"],
    ["Salome","Open-source pre/post-processing and multiphysics simulation platform","https://www.salome-platform.org/"]
  ]},
  { group:"Open BIM, IFC and built-asset data", items:[
    ["Bonsai BIM","Blender-based native IFC authoring, review and coordination","https://bonsaibim.org/"],
    ["IfcOpenShell","Open-source IFC library, geometry engine, APIs and conversion tools","https://ifcopenshell.org/"],
    ["Blender","Open 3D creation suite for visualization, geometry and scene workflows","https://www.blender.org/"],
    ["BIMserver","Open-source BIM server and IFC collaboration infrastructure","https://github.com/opensourceBIM/BIMserver"],
    ["Speckle","Open-source AEC data collaboration and model exchange platform","https://speckle.systems/"],
    ["buildingSMART IFC","Industry Foundation Classes open BIM data standard","https://www.buildingsmart.org/standards/bsi-standards/industry-foundation-classes/"]
  ]}
];

const digitalTwinStack = [
  { group:"Digital-twin platforms, data models and interoperability", items:[
    ["Eclipse Ditto","Open-source IoT digital-twin framework for device state, APIs and access control","https://eclipse.dev/ditto/"],
    ["FIWARE","Open-source smart-city and digital-twin components using NGSI-LD context data","https://www.fiware.org/"],
    ["Eclipse BaSyx","Open-source Asset Administration Shell (AAS) infrastructure for Industry 4.0 digital twins","https://eclipse.dev/basyx/"],
    ["NGSI-LD","Context-information API and linked-data model for smart applications","https://www.etsi.org/committee/cim"],
    ["OpenUSD","Interchangeable 3D scene graph and asset-description foundation","https://openusd.org/"],
    ["OGC SensorThings API","Open standard for interoperable sensor and observation data","https://www.ogc.org/standard/sensorthings/"],
    ["OGC 3D Tiles","Streaming standard for city-scale 3D buildings, terrain and infrastructure","https://www.ogc.org/standard/3dtiles/"]
  ]},
  { group:"Digital twins for MHRP — practical application domains", items:[
    ["Urban digital twins","Buildings, land use, population exposure, lifelines and urban growth scenarios","https://www.oecd.org/regional/"],
    ["Critical-infrastructure twins","Transport, energy, water and communications assets with condition and service-state data","https://www.cisa.gov/topics/critical-infrastructure-security-and-resilience"],
    ["Environmental / Earth-system twins","Coupled atmosphere, hydrology, terrain, land cover and hazard processes","https://earth2studio.readthedocs.io/"],
    ["Disaster-risk and resilience twins","Scenario simulation, cascading failures, exposure, vulnerability, early warning and recovery planning","https://www.undrr.org/"]
  ]}
];

const courses = [
  { title:"UNDRR — DELTA Resilience: hazardous events, losses and damages", format:"Self-paced online · specialist", detail:"Data standards, governance, collection, interoperable disaster-loss records and decision applications.", url:"https://www.undrr.org/resource/training-course/tracking-hazardous-events-and-disaster-losses-and-damages-delta-resilience" },
  { title:"UNESCO — Landslide risk assessment, monitoring and forecasting", format:"Free · self-paced · certificate", detail:"Landslide typologies, risk assessment, monitoring, mitigation and early-warning methods.", url:"https://openlearning.unesco.org/courses/course-v1:UNESCO+BE-RESILIENT-01+2024/" },
  { title:"UNESCO — Flood Hazard and Exposure Mapping", format:"Free · self-paced · certificate", detail:"Flood hazard and exposure mapping using openLISEM, QGIS and remote-sensing workflows.", url:"https://openlearning.unesco.org/courses/course-v1:UNESCO+Hydro-Resilience_01+2025/about" },
  { title:"WMO ETRP", format:"Training catalogue", detail:"Meteorology, hydrology, forecasting, climate services and operational warning.", url:"https://etrp.wmo.int/" },
  { title:"NASA ARSET", format:"Many free webinars and trainings", detail:"Applied remote sensing for disasters, floods, fires, drought, landslides and climate applications.", url:"https://appliedsciences.nasa.gov/what-we-do/capacity-building/arset" },
  { title:"World Bank Open Learning Campus", format:"Open learning catalogue", detail:"Disaster risk finance, resilience, urban development, climate adaptation and geospatial learning.", url:"https://olc.worldbank.org/" },
  { title:"UN CC:e-Learn", format:"Free climate learning catalogue", detail:"Climate adaptation, climate science, policy and resilience learning paths.", url:"https://unccelearn.org/" }
];

const repositories = [
  ["OpenAlex","Open scholarly works, authors, institutions and topics","https://openalex.org/"],
  ["Crossref","DOI metadata and scholarly publication records","https://www.crossref.org/"],
  ["DOAJ","Directory of open-access journals","https://doaj.org/"],
  ["CORE","Open-access research discovery and aggregation","https://core.ac.uk/"],
  ["Zenodo","Research datasets, software, publications and DOI archiving","https://zenodo.org/"],
  ["PANGAEA","Earth and environmental science data","https://www.pangaea.de/"],
  ["NASA Earthdata","NASA Earth-observation and Earth-science datasets","https://www.earthdata.nasa.gov/"],
  ["Copernicus Data Space","Sentinel satellite data and processing services","https://dataspace.copernicus.eu/"],
  ["USGS Earthquake Feeds","Official earthquake event feeds and GeoJSON","https://earthquake.usgs.gov/earthquakes/feed/v1.0/"],
  ["NASA EONET","Curated natural-event information","https://eonet.gsfc.nasa.gov/"],
  ["EM-DAT","International disaster database; access conditions apply","https://www.emdat.be/"],
  ["ReliefWeb","Humanitarian reports, situation updates and maps","https://reliefweb.int/"]
];

const portals = [
  ["EURAXESS","European research jobs, doctoral positions and funding","https://euraxess.ec.europa.eu/jobs"],
  ["FindAPhD","Doctoral projects and funded PhD search","https://www.findaphd.com/"],
  ["Academic Positions","International academic vacancies","https://academicpositions.com/"],
  ["EGU Jobs & Careers","Earth, environmental and geoscience vacancies","https://www.egu.eu/ecs/careers/"],
  ["DAAD Scholarship Database","Study and research funding in Germany","https://www.daad.de/en/studying-in-germany/scholarships/"],
  ["MSCA Doctoral Networks","EU-funded doctoral training networks","https://marie-sklodowska-curie-actions.ec.europa.eu/actions/doctoral-networks"],
  ["Jobs at Nature","Research and academic job listings","https://www.nature.com/naturecareers"]
];

function LinkGrid({items}) {
  return <div className="intel-link-grid">{items.map(([name,desc,url])=><a key={name} href={url} target="_blank" rel="noreferrer" className="intel-link"><span><b>{name}</b><small>{desc}</small></span><i>↗</i></a>)}</div>;
}

export default function IntelligencePage(){
  const [tab,setTab]=useState("all");
  const [q,setQ]=useState("");
  const filtered=useMemo(()=>opportunities.filter(x=>(tab==="all"||x.title.toLowerCase().includes(tab))&&(x.title+" "+x.field+" "+x.place+" "+x.detail).toLowerCase().includes(q.toLowerCase())),[tab,q]);
  return <main className="intel-page">
    <div className="intel-top"><a href="../">← MHRP HOME</a><span>RESEARCH · FUNDING · TECHNOLOGY · OPEN SCIENCE</span><span>UPDATED 24 DEC 2026</span></div>
    <header className="intel-hero"><div className="intel-kicker">MHRP / SCIENCE & OPPORTUNITY INTELLIGENCE</div><h1>Research, opportunities<br/><em>and tools that move risk science forward.</em></h1><p>A curated gateway to funded postgraduate research, new scientific publications, practical open-source software, remote-sensing systems, specialist training and trusted research infrastructure for multi-hazard risk reduction.</p><div className="intel-stats"><span><b>08</b> Funding leads</span><span><b>06</b> Recent papers</span><span><b>60+</b> Tools & platforms</span><span><b>07</b> Training routes</span></div></header>
    <section className="intel-section"><div className="intel-heading"><span>01 / GRADUATE FUNDING</span><h2>Postgraduate opportunities</h2><p>Live or recently advertised opportunities selected for relevance to multi-hazard risk, climate resilience, geospatial science and computational environmental research. Funding and eligibility must be confirmed on the official vacancy page.</p></div>
      <div className="intel-controls"><input aria-label="Search opportunities" value={q} onChange={e=>setQ(e.target.value)} placeholder="Search discipline, institution or location…"/><div>{["all","phd","ai","remote sensing"].map(x=><button key={x} className={tab===x?"active":""} onClick={()=>setTab(x)}>{x==="all"?"All":x.toUpperCase()}</button>)}</div></div>
      <div className="intel-op-grid">{filtered.map((x,i)=><article className="intel-op" key={x.title}><div className="intel-op-meta"><span>{x.status}</span><b>{x.deadline}</b></div><h3>{x.title}</h3><div className="intel-place">{x.place}</div><p>{x.detail}</p><small className="intel-field">{x.field}</small><div className="intel-note">{x.note}</div><a href={x.url} target="_blank" rel="noreferrer">Official listing / details ↗</a></article>)}</div>
    </section>
    <section className="intel-dark"><div className="intel-section"><div className="intel-heading"><span>02 / FRONTIER RESEARCH</span><h2>Recent scientific publications</h2><p>Selected 2026 papers and reviews with direct relevance to multi-hazard intelligence, remote sensing, data assimilation, AI and early warning.</p></div><div className="intel-paper-grid">{papers.map(p=><article className="intel-paper" key={p.title}><div>{p.date} <span>· {p.journal}</span></div><h3>{p.title}</h3><p>{p.relevance}</p><a href={p.url} target="_blank" rel="noreferrer">Read publication ↗</a></article>)}</div></div></section>
    <section className="intel-section"><div className="intel-heading"><span>03 / COMPUTATIONAL TOOLBOX</span><h2>Open-source and free software</h2><p>Grouped by operational task. “Free” does not always mean “open source”; licensing and usage restrictions should be checked before deployment.</p></div>{software.map(g=><div className="intel-tool-group" key={g.group}><h3>{g.group}</h3><LinkGrid items={g.items}/></div>)}</section>
    <section className="intel-dark"><div className="intel-section"><div className="intel-heading"><span>04 / NEXT-GENERATION GEOSPATIAL</span><h2>Rust GIS, GeoLibre and 3D geospatial</h2><p>Modern GIS foundations, Rust-native geospatial processing, browser/desktop GIS and interoperable 3D globe infrastructure. These are complementary layers, not interchangeable products.</p></div>{geospatialEngineering.map(g=><div className="intel-tool-group" key={g.group}><h3>{g.group}</h3><LinkGrid items={g.items}/></div>)}</div></section>
    <section className="intel-section"><div className="intel-heading"><span>05 / GPU & PHYSICS AI</span><h2>NVIDIA open-source ecosystem</h2><p>Selected open repositories and frameworks relevant to accelerated geospatial analytics, physics-informed learning, weather/climate modelling and simulation. NVIDIA's wider ecosystem includes both open-source libraries and proprietary services; check each repository's licence and product terms.</p></div><LinkGrid items={nvidiaOpen}/></section>
    <section className="intel-dark"><div className="intel-section"><div className="intel-heading"><span>06 / ENGINEERING MODEL AUTHORING</span><h2>Open CAD & Open BIM</h2><p>Open geometry kernels, parametric CAD, IFC-native BIM and model-exchange infrastructure for buildings, lifelines and engineered assets.</p></div>{openCadBim.map(g=><div className="intel-tool-group" key={g.group}><h3>{g.group}</h3><LinkGrid items={g.items}/></div>)}</div></section>
    <section className="intel-section"><div className="intel-heading"><span>07 / CONNECTED PHYSICAL & DIGITAL SYSTEMS</span><h2>Digital twins</h2><p>A digital twin is not merely a 3D model: it connects a physical asset or system to governed data, observations, state updates, models and decision workflows. For MHRP, the target is a multi-scale twin linking environment, hazards, exposed people, critical infrastructure and response operations.</p></div>{digitalTwinStack.map(g=><div className="intel-tool-group" key={g.group}><h3>{g.group}</h3><LinkGrid items={g.items}/></div>)}<div className="intel-note" style={{marginTop:24}}>MHRP reference architecture: Earth observation + GIS / BIM / asset registries + IoT and monitoring feeds → interoperable data layer (STAC, OGC APIs, SensorThings, IFC, NGSI-LD) → physics-based and AI models → uncertainty / scenario engine → Cesium or GeoLibre visualization → decision-support and early-warning services. Validate against historical events, field observations and expert review.</div></div></section>
    <section className="intel-dark"><div className="intel-section"><div className="intel-heading"><span>04 / PROFESSIONAL DEVELOPMENT</span><h2>Specialist courses and training</h2><p>Prioritise practical learning in disaster data, hazard mapping, remote sensing, early warning and climate adaptation.</p></div><div className="intel-course-grid">{courses.map(c=><article className="intel-course" key={c.title}><span>{c.format}</span><h3>{c.title}</h3><p>{c.detail}</p><a href={c.url} target="_blank" rel="noreferrer">Course / catalogue ↗</a></article>)}</div></div></section>
    <section className="intel-section"><div className="intel-heading"><span>05 / RESEARCH INFRASTRUCTURE</span><h2>Scientific databases, data portals and repositories</h2><p>For discoverability, reproducibility and traceable evidence. Check each provider's access, licensing and citation requirements.</p></div><LinkGrid items={repositories}/></section>
    <section className="intel-section intel-soft"><div className="intel-heading"><span>06 / ACADEMIC CAREER RADAR</span><h2>Where to monitor funded positions</h2><p>Institutional and discipline-specific vacancy portals to check regularly.</p></div><LinkGrid items={portals}/></section>
    <footer className="intel-footer"><a href="../">MHRP — Multi-Hazard Risk Planning</a><p>Editorial policy: source-first curation; distinguish peer-reviewed papers from preprints; distinguish fully funded awards from partial fee waivers; show deadlines and eligibility caveats; link to original publishers and institutions. Last reviewed: 24 December 2026.</p></footer>
  </main>;
}
