'use client';

import { useMemo, useState } from "react";

const opportunities = [
  { status:"Fully funded · international applicants", deadline:"13 Jan 2027", title:"Loughborough — Uncertainty propagation in urban flood forecasting", place:"United Kingdom · Loughborough University · IRISK-27-LU16", field:"Probabilistic flood forecasting · uncertainty quantification · GPU modelling · physics-informed AI", detail:"3.5-year PhD starting October 2027. Investigates how rainfall forecast uncertainty propagates into flood extent and road disruption probabilities, using GPU-accelerated HiPIMS simulations, observations and independent-event validation. The official listing states full funding for UK and international applicants.", url:"https://www.lboro.ac.uk/study/postgraduate/research-degrees/phd-opportunities/uncertainty-propagation-urban-flood/", note:"Primary supervisor: Dr Huili Chen; co-supervisor: Professor Qiuhua Liang. Confirm the current international funding terms and submit before the stated deadline." },
  { status:"Fully funded · international applicants", deadline:"13 Jan 2027", title:"Loughborough — Trustworthy agentic AI for personalised flood warning", place:"United Kingdom · Loughborough University · IRISK-27-LU09", field:"Agentic AI · LLMs · probabilistic forecasts · emergency decision support", detail:"3.5-year PhD starting October 2027. Develops a flood-warning mediator combining HiPIMS forecasts, impact knowledge, personalised guidance, uncertainty communication and human-in-the-loop oversight. The official listing states full funding for UK and international applicants.", url:"https://www.lboro.ac.uk/study/postgraduate/research-degrees/phd-opportunities/trustworthy-agentic-ai/", note:"Primary supervisor: Xue Tong; co-supervisors include Qiuhua Liang and Qinggang Meng. Review the formal eligibility and funding conditions." },
  { status:"Fully funded · international applicants", deadline:"13 Jan 2027", title:"Loughborough — Unequal climate resilience: flood and heat risk intelligence", place:"United Kingdom · Loughborough University · IRISK-27-LU14", field:"Compound climate risk · AI · urban heat · flood vulnerability · equitable adaptation", detail:"3.5-year PhD starting October 2027. Examines how flood and extreme-heat risks interact with social inequality, housing conditions and the built environment, developing AI-enabled risk intelligence for fairer adaptation. The official listing states full funding for UK and international applicants.", url:"https://www.lboro.ac.uk/study/postgraduate/research-degrees/phd-opportunities/unequal-climate-resilience/", note:"Check the university's detailed entry requirements and the international studentship allocation before applying." },
  { status:"Fully funded · closing soon", deadline:"31 Dec 2026 or until filled", title:"ADAPT-X — AI prediction and climate attribution of extreme events", place:"Spain · IGEO-CSIC / Complutense University of Madrid", field:"AI weather prediction · extreme precipitation · heatwaves · drought · climate attribution", detail:"Four-year fully funded doctoral position starting Spring 2027 or as soon as possible. Research focuses on AI-based prediction and attribution of extreme events. The call is open until 31 December 2026 or until filled.", url:"https://bernatj.github.io/assets/pdf/PhD_offer_ADAPTX.pdf", note:"The call document does not establish all international eligibility details in the summary; contact the supervisors and confirm documentation, salary and nationality conditions immediately." },
  { status:"PhD project · not funded", deadline:"30 Apr 2027", title:"University of Leeds — Physics-informed machine learning for water prediction", place:"United Kingdom · University of Leeds · PGR-P-906", field:"PINNs · neural operators · hydrology · flood and drought prediction · contaminant transport", detail:"International applicants are eligible. The project integrates physical laws, observations and machine learning for river flow, groundwater, flood, drought and water-quality prediction. The official page explicitly lists this project as non-funded.", url:"https://phd.leeds.ac.uk/project/906-physics-informed-machine-learning-for-water-prediction", note:"Included as a strong research-fit lead, not as a funded studentship. Applicants would need to secure independent funding." }
];

const papers = [
  { date:"01 Oct 2026", title:"A knowledge-based decision support framework for multi-hazard and cascading NaTech risk assessment: Systematic review and multi-criteria evaluation", journal:"International Journal of Disaster Risk Reduction · Open access", relevance:"Reviews 27 multi-hazard and NaTech frameworks and proposes modular integration of probabilistic dependencies, hazard chains, agent-based propagation, ontology-based fusion and explainable AI.", url:"https://www.sciencedirect.com/science/article/pii/S2212420926004140" },
  { date:"Sep 2026", title:"Dynamic risk assessment of riverbank collapse: A cascading framework integrating explainable AI and InSAR", journal:"Engineering Geology", relevance:"Combines InSAR-derived deformation, susceptibility modelling and explainable AI to support dynamic riverbank-failure risk assessment.", url:"https://www.sciencedirect.com/science/article/pii/S0013795226003522" },
  { date:"23 Jun 2026", title:"Rapid construction and analysis of cascading events for disaster investigation and assessment", journal:"Scientific Reports · Open access", relevance:"Develops a framework for constructing disaster event chains from limited post-event information, supporting event reconstruction and cascading-impact analysis.", url:"https://www.nature.com/articles/s41598-026-59180-9" },
  { date:"May 2026", title:"Assessing the probabilistic evolution of cascading hazards of landslide–river blockage–dam breaching–flood by integrating physics-based and data-driven methods", journal:"Reliability Engineering & System Safety", relevance:"Combines physics-based models and Bayesian networks to quantify multi-path dependencies and uncertainty along a cascading hazard sequence.", url:"https://www.sciencedirect.com/science/article/pii/S0951832025012967" },
  { date:"15 Apr 2026", title:"A cascading risk and resilience assessment framework for urban lifeline systems under extreme flooding", journal:"Journal of Environmental Management", relevance:"Connects flood impacts across interdependent urban lifelines, identifies vulnerable communities and supports infrastructure restoration priorities.", url:"https://www.sciencedirect.com/science/article/pii/S030147972601042X" },
  { date:"25 Feb 2026", title:"Towards Digital Twin in Flood Forecasting with Data Assimilation Satellite Earth Observations—A Proof-of-Concept", journal:"Remote Sensing · Open access", relevance:"Demonstrates a flood-forecasting digital twin using satellite Earth observations and data assimilation, validated against the 2021 Luxembourg flood event.", url:"https://www.mdpi.com/2072-4292/18/5/685" }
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
    <header className="intel-hero"><div className="intel-kicker">MHRP / SCIENCE & OPPORTUNITY INTELLIGENCE</div><h1>Research, opportunities<br/><em>and tools that move risk science forward.</em></h1><p>A curated gateway to funded postgraduate research, new scientific publications, practical open-source software, remote-sensing systems, specialist training and trusted research infrastructure for multi-hazard risk reduction.</p><div className="intel-stats"><span><b>05</b> Doctoral leads</span><span><b>06</b> Recent papers</span><span><b>60+</b> Tools & platforms</span><span><b>07</b> Training routes</span></div></header>
    <section className="intel-section"><div className="intel-heading"><span>01 / GRADUATE FUNDING</span><h2>Postgraduate opportunities</h2><p>Live or recently advertised opportunities selected for relevance to multi-hazard risk, climate resilience, geospatial science and computational environmental research. Funding and eligibility must be confirmed on the official vacancy page.</p></div>
      <div className="intel-controls"><input aria-label="Search opportunities" value={q} onChange={e=>setQ(e.target.value)} placeholder="Search discipline, institution or location…"/><div>{["all","phd","ai","remote sensing"].map(x=><button key={x} className={tab===x?"active":""} onClick={()=>setTab(x)}>{x==="all"?"All":x.toUpperCase()}</button>)}</div></div>
      <div className="intel-op-grid">{filtered.map((x,i)=><article className="intel-op" key={x.title}><div className="intel-op-meta"><span>{x.status}</span><b>{x.deadline}</b></div><h3>{x.title}</h3><div className="intel-place">{x.place}</div><p>{x.detail}</p><small className="intel-field">{x.field}</small><div className="intel-note">{x.note}</div><a href={x.url} target="_blank" rel="noreferrer">Official listing / details ↗</a></article>)}</div>
    </section>
    <section className="intel-dark"><div className="intel-section"><div className="intel-heading"><span>02 / FRONTIER RESEARCH</span><h2>Recent scientific publications</h2><p>Selected 2026 papers and reviews with direct relevance to multi-hazard intelligence, remote sensing, data assimilation, AI and early warning.</p></div><div className="intel-paper-grid">{papers.map(p=><article className="intel-paper" key={p.title}><div>{p.date} <span>· {p.journal}</span></div><h3>{p.title}</h3><p>{p.relevance}</p><a href={p.url} target="_blank" rel="noreferrer">Read publication ↗</a></article>)}</div></div></section>
    <section className="intel-section">
      <div className="intel-heading"><span>03 / TECHNOLOGY EXPLAINERS</span><h2>From observation to operational decisions</h2><p>Core technology families used across disaster risk science. Each layer has a distinct role; reliable decision support depends on their integration, validation and uncertainty reporting.</p></div>
      <div className="intel-spotlight-grid">
        <article className="intel-spotlight"><img src="https://www.copernicus.eu/system/files/styles/image_of_the_day/private/2026-03/image_day/20260313_Floods%20Australia.png?itok=2zFSuzFE" alt="Copernicus satellite flood extent map" loading="lazy"/><div><span>01 · EARTH OBSERVATION</span><h3>Satellite monitoring & GeoAI</h3><p>Sentinel-1 SAR supports flood detection through cloud and at night; Sentinel-2 and Landsat add optical land-cover and damage context. Combine EO with DEMs, population, buildings and lifelines to derive exposure and impact layers. Satellite revisit and acquisition gaps must be considered.</p><a href="https://global-flood.emergency.copernicus.eu/technical-information/glofas-gfm/" target="_blank" rel="noreferrer">Explore Copernicus Global Flood Monitoring ↗</a></div></article>
        <article className="intel-spotlight"><img src="https://images.prismic.io/cesium/Zg3BwjskWekewCgR_TMG_TokyoDigitalTwin3DViewer.png?auto=compress%2Cformat&w=1999" alt="Cesium 3D city digital twin" loading="lazy"/><div><span>02 · 3D GEO & DIGITAL TWINS</span><h3>3D cities and infrastructure twins</h3><p>CesiumJS, 3D Tiles, IFC/BIM and sensor streams can connect terrain, buildings, transport, utilities and environmental models. A digital twin requires governed live or periodic observations, asset identity, state updates and decision workflows—not just a 3D scene.</p><a href="https://cesium.com/learn/cesiumjs-learn/" target="_blank" rel="noreferrer">Explore CesiumJS ↗</a></div></article>
        <article className="intel-spotlight"><img src="https://assets.science.nasa.gov/dynamicimage/assets/science/esd/eo/images/imagerecords/154000/154225/castleberry_aviris_20250319_lrg.jpg?crop=faces%2Cfocalpoint&fit=clip&h=1250&w=1440" alt="NASA airborne infrared wildfire map" loading="lazy"/><div><span>03 · MULTI-SENSOR HAZARD INTELLIGENCE</span><h3>Thermal, SAR, InSAR & sensor fusion</h3><p>Thermal infrared supports active-fire and heat anomaly mapping; SAR supports flood and surface-change monitoring; InSAR measures ground deformation. Fusion should preserve sensor uncertainty, spatial resolution, acquisition time and quality flags.</p><a href="https://science.nasa.gov/earth/earth-observatory/wildfire-maps-help-firefighters-in-real-time-154225/" target="_blank" rel="noreferrer">Explore NASA wildfire mapping ↗</a></div></article>
        <article className="intel-spotlight"><img src="https://assets.science.nasa.gov/dynamicimage/assets/science/esd/eo/images/iotd/2026/a-trio-of-tropical-cyclones-in-the-pacific/pacificstorms_epic_20260901_lrg.jpg?crop=faces%2Cfocalpoint&fit=clip&h=1598&w=1598" alt="NASA satellite observation of tropical cyclones" loading="lazy"/><div><span>04 · PHYSICS-AI & DATA ASSIMILATION</span><h3>PINNs, neural operators & probabilistic updating</h3><p>Physics-informed learning embeds governing equations or constraints in model training; neural operators can accelerate mappings between forcing and system states. Data assimilation updates model states with observations, while ensembles and Bayesian methods quantify predictive uncertainty.</p><a href="https://github.com/NVIDIA/physicsnemo" target="_blank" rel="noreferrer">Explore NVIDIA PhysicsNeMo ↗</a></div></article>
      </div>
      <p className="intel-image-credit">Image credits: Copernicus, Cesium and NASA Earth Observatory / DSCOVR-EPIC. Click each image card's source link for original context and usage information.</p>
    </section>
    <section className="intel-section"><div className="intel-heading"><span>03 / COMPUTATIONAL TOOLBOX</span><h2>Open-source and free software</h2><p>Grouped by operational task. “Free” does not always mean “open source”; licensing and usage restrictions should be checked before deployment.</p></div>{software.map(g=><div className="intel-tool-group" key={g.group}><h3>{g.group}</h3><LinkGrid items={g.items}/></div>)}</section>
    <section className="intel-dark"><div className="intel-section"><div className="intel-heading"><span>04 / NEXT-GENERATION GEOSPATIAL</span><h2>Rust GIS, GeoLibre and 3D geospatial</h2><p>Modern GIS foundations, Rust-native geospatial processing, browser/desktop GIS and interoperable 3D globe infrastructure. These are complementary layers, not interchangeable products.</p></div>{geospatialEngineering.map(g=><div className="intel-tool-group" key={g.group}><h3>{g.group}</h3><LinkGrid items={g.items}/></div>)}</div></section>
    <section className="intel-section"><div className="intel-heading"><span>05 / GPU & PHYSICS AI</span><h2>NVIDIA open-source ecosystem</h2><p>Selected open repositories and frameworks relevant to accelerated geospatial analytics, physics-informed learning, weather/climate modelling and simulation. NVIDIA's wider ecosystem includes both open-source libraries and proprietary services; check each repository's licence and product terms.</p></div><LinkGrid items={nvidiaOpen}/></section>
    <section className="intel-dark"><div className="intel-section"><div className="intel-heading"><span>06 / ENGINEERING MODEL AUTHORING</span><h2>Open CAD & Open BIM</h2><p>Open geometry kernels, parametric CAD, IFC-native BIM and model-exchange infrastructure for buildings, lifelines and engineered assets.</p></div>{openCadBim.map(g=><div className="intel-tool-group" key={g.group}><h3>{g.group}</h3><LinkGrid items={g.items}/></div>)}</div></section>
    <section className="intel-section"><div className="intel-heading"><span>07 / CONNECTED PHYSICAL & DIGITAL SYSTEMS</span><h2>Digital twins</h2><p>A digital twin is not merely a 3D model: it connects a physical asset or system to governed data, observations, state updates, models and decision workflows. For MHRP, the target is a multi-scale twin linking environment, hazards, exposed people, critical infrastructure and response operations.</p></div>{digitalTwinStack.map(g=><div className="intel-tool-group" key={g.group}><h3>{g.group}</h3><LinkGrid items={g.items}/></div>)}<div className="intel-note" style={{marginTop:24}}>MHRP reference architecture: Earth observation + GIS / BIM / asset registries + IoT and monitoring feeds → interoperable data layer (STAC, OGC APIs, SensorThings, IFC, NGSI-LD) → physics-based and AI models → uncertainty / scenario engine → Cesium or GeoLibre visualization → decision-support and early-warning services. Validate against historical events, field observations and expert review.</div></section>
    <section className="intel-dark"><div className="intel-section"><div className="intel-heading"><span>04 / PROFESSIONAL DEVELOPMENT</span><h2>Specialist courses and training</h2><p>Prioritise practical learning in disaster data, hazard mapping, remote sensing, early warning and climate adaptation.</p></div><div className="intel-course-grid">{courses.map(c=><article className="intel-course" key={c.title}><span>{c.format}</span><h3>{c.title}</h3><p>{c.detail}</p><a href={c.url} target="_blank" rel="noreferrer">Course / catalogue ↗</a></article>)}</div></div></section>
    <section className="intel-section"><div className="intel-heading"><span>05 / RESEARCH INFRASTRUCTURE</span><h2>Scientific databases, data portals and repositories</h2><p>For discoverability, reproducibility and traceable evidence. Check each provider's access, licensing and citation requirements.</p></div><LinkGrid items={repositories}/></section>
    <section className="intel-section intel-soft"><div className="intel-heading"><span>06 / ACADEMIC CAREER RADAR</span><h2>Where to monitor funded positions</h2><p>Institutional and discipline-specific vacancy portals to check regularly.</p></div><LinkGrid items={portals}/></section>
    <section className="intel-section intel-research-methods">
      <div className="intel-heading"><span>08 / SCIENTIFIC METHODS & RESEARCH DESIGN</span><h2>How rigorous multi-hazard risk intelligence is built</h2><p>A practical methods reference for reproducible studies, from hazard-process representation to decision analysis. Methods must be selected according to the research question, data support, scale and validation design.</p></div>
      <div className="intel-method-grid">
        <article><img src="https://www.copernicus.eu/system/files/styles/image_of_the_day/private/2023-02/image_day/20230210_EMSR648_AoI04.png?itok=P-1Vhdr-" alt="Earthquake impact mapping example" loading="lazy"/><div><span>01 · HAZARD & EXPOSURE</span><h3>Spatial hazard characterization</h3><p>Event catalogues, intensity measures, frequency analysis, susceptibility, footprints, return periods and exposure overlays. Keep event inventories, spatial resolution, temporal coverage and completeness limitations explicit.</p><small>Methods: GIS overlay · spatial statistics · frequency analysis · terrain analysis · remote sensing</small></div></article>
        <article><img src="https://d2pn8kiwq2w21t.cloudfront.net/original_images/Opera-Hero-Overview-Infographic-v6.jpg" alt="NASA OPERA remote sensing and deformation products" loading="lazy"/><div><span>02 · OBSERVATION & DATA ASSIMILATION</span><h3>Multi-sensor evidence integration</h3><p>Combine optical imagery, SAR, InSAR, LiDAR, GNSS, hydrometeorological gauges and field observations using consistent coordinate reference systems, acquisition times, uncertainty metadata and quality control.</p><small>Methods: STAC · OGC SensorThings · Kalman filters · ensemble assimilation · change detection</small></div></article>
        <article><img src="https://research.ibm.com/_next/image?q=75&url=https%3A%2F%2Fresearch-website-prod-cms-uploads.s3.us.cloud-object-storage.appdomain.cloud%2FValencia_Short_Smaller_2_3666552c1b.gif&w=640" alt="Satellite and model-based flood mapping visualization" loading="lazy"/><div><span>03 · PROBABILISTIC MODELLING</span><h3>Uncertainty, dependence & compound events</h3><p>Represent aleatory variability and epistemic uncertainty separately. Model dependence between hazards and drivers; assess compound-event probabilities, conditional exceedance and scenario sensitivity without assuming independence by default.</p><small>Methods: Bayesian networks · copulas · Monte Carlo · ensemble modelling · sensitivity analysis</small></div></article>
        <article><img src="https://images.prismic.io/cesium/Zg3BwjskWekewCgR_TMG_TokyoDigitalTwin3DViewer.png?auto=compress%2Cformat&w=1999" alt="3D urban digital twin visualization" loading="lazy"/><div><span>04 · CASCADING & SYSTEMIC RISK</span><h3>Interdependency and cascading failure</h3><p>Represent hazard-to-hazard, infrastructure-to-infrastructure and service-to-community pathways. Distinguish triggering, amplification, propagation and recovery; test network topology and critical dependencies.</p><small>Methods: Bayesian networks · event trees · fault trees · graph theory · system dynamics · agent-based models</small></div></article>
      </div>
      <div className="intel-method-notes"><b>Minimum reproducibility checklist</b><ul><li>Define spatial and temporal units, hazard taxonomy, scenario boundaries and analysis scale.</li><li>Document source provenance, licence, preprocessing, missingness, resolution and coordinate reference system.</li><li>Separate calibration, validation and test data; avoid spatial and temporal leakage.</li><li>Report uncertainty intervals, sensitivity, baseline comparisons and model limitations.</li><li>Validate with historical events, independent observations and structured expert review.</li><li>Translate outputs into decisions, thresholds, lead times and responsible institutional roles.</li></ul></div>
      <p className="intel-image-credit">Illustrative scientific images from Copernicus EMS, NASA JPL / OPERA, IBM Research and Cesium. They are examples of observation and visualization workflows, not operational hazard alerts.</p>
    </section>
    <section className="intel-dark"><div className="intel-section"><div className="intel-heading"><span>09 / AUTHORITATIVE DATA & OPERATIONAL KNOWLEDGE</span><h2>Primary-source disaster intelligence</h2><p>Use authoritative event and mapping portals for evidence discovery. Check each dataset's latency, spatial resolution, licensing, validation status and operational limitations before analysis.</p></div><div className="intel-link-grid">
      <a className="intel-link" href="https://disasters.nasa.gov/" target="_blank" rel="noreferrer"><span><b>NASA Disasters Portal</b><small>Earth-observation products and hazard-specific mapping resources</small></span><i>↗</i></a>
      <a className="intel-link" href="https://eonet.gsfc.nasa.gov/" target="_blank" rel="noreferrer"><span><b>NASA EONET</b><small>Curated near-real-time natural-event metadata and imagery links</small></span><i>↗</i></a>
      <a className="intel-link" href="https://mapping.emergency.copernicus.eu/" target="_blank" rel="noreferrer"><span><b>Copernicus EMS Mapping</b><small>Preparedness, rapid mapping, recovery and downloadable products</small></span><i>↗</i></a>
      <a className="intel-link" href="https://www.undrr.org/our-work/training" target="_blank" rel="noreferrer"><span><b>UNDRR Training</b><small>Disaster risk reduction, resilience assessment and multi-hazard early warning capacity</small></span><i>↗</i></a>
    </div></div></section>
    <footer className="intel-footer"><a href="../">MHRP — Multi-Hazard Risk Planning</a><p>Editorial policy: source-first curation; distinguish peer-reviewed papers from preprints; distinguish fully funded awards from partial fee waivers; show deadlines and eligibility caveats; link to original publishers and institutions. Last reviewed: 24 December 2026.</p></footer>
  </main>;
}
