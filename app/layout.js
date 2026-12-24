import "./globals.css";

export const metadata = {
  title: "MHRP — Multi-Hazard Risk Planning",
  description: "Global Knowledge & Impacts Hub connecting science, systems thinking, technologies and action for multi-hazard risk reduction.",
  metadataBase: new URL("https://m-amin-saleh-ahmadi.github.io/MHRP/"),
  openGraph: {
    title: "MHRP — Knowledge. Science. Systems. Impacts.",
    description: "An international knowledge and intelligence platform for multi-hazard risk planning.",
    type: "website"
  }
};

function NetworkFooter() {
  const websites = [
    ["M.A.S.A. Portal", "https://m-amin-saleh-ahmadi.github.io/", "⌂"],
    ["R-D · Research", "https://m-amin-saleh-ahmadi.github.io/R-D/", "⌘"],
    ["Risk", "https://m-amin-saleh-ahmadi.github.io/Risk/", "◈"],
    ["QC", "https://m-amin-saleh-ahmadi.github.io/QC/", "✓"],
    ["CEE", "https://m-amin-saleh-ahmadi.github.io/CEE/", "▤"],
    ["MHRP", "https://m-amin-saleh-ahmadi.github.io/MHRP/", "◎"],
    ["Fractal · Systems Engineering", "https://m-amin-saleh-ahmadi.github.io/Fractal/", "⌘"],
    ["Open Scientific API Lab", "https://m-amin-saleh-ahmadi.github.io/open-data-api-lab.html", "⌗"],
    ["Data Hub", "https://m-amin-saleh-ahmadi.github.io/data-hub.html", "⌗"],
    ["Operator Workspace", "https://m-amin-saleh-ahmadi.github.io/operator-workspace.html", "⚙"],
    ["MHRP Calculation Tools", "https://m-amin-saleh-ahmadi.github.io/MHRP/tools/", "∑"]
  ];
  const socials = [
    ["LinkedIn", "https://ir.linkedin.com/in/mohammad-amin-saleh-ahmadi-681a10a7", "linkedin"],
    ["GitHub", "https://github.com/m-amin-saleh-ahmadi", "github"],
    ["Instagram · Disasters", "https://www.instagram.com/disasters.engineering/", "instagram"],
    ["Instagram · M.A.S.A. QC", "https://www.instagram.com/m.a.s.a.qc/", "instagram"],
    ["Telegram · Disasters", "https://t.me/disaster_engineering", "telegram"],
    ["Telegram · Rehabilitation", "https://t.me/rehabillation", "telegram"],
    ["YouTube", "https://www.youtube.com/@mohammad.amin.saleh.ahmadi", "youtube"],
    ["ResearchGate", "https://www.researchgate.net/profile/Mohammad_Amin_Saleh_Ahmadi", "researchgate"],
    ["TikTok", "https://www.tiktok.com/@Disasters_Engineering", "tiktok"],
    ["Mastodon", "https://techhub.social/@Disasters", "mastodon"],
    ["Substack", "https://substack.com/profile/121726981", "substack"],
    ["Bluesky · Disasters Engineering", "https://bsky.app/profile/disasters.bsky.social", "bluesky"],
    ["Academia.edu", "https://tehran.academia.edu/aminsalehahmadiutacir", "academiaedu"],
    ["SlideShare", "https://es.slideshare.net/aminsalehahmadi", "slideshare"]
  ];
  const dataResources = [
    ["EM-DAT · Disaster database", "https://public.emdat.be/"],
    ["EM-DAT access & licensing", "https://doc.emdat.be/docs/data-accessibility/"],
    ["Humanitarian Data Exchange", "https://data.humdata.org/"],
    ["INFORM Risk Index", "https://drmkc.jrc.ec.europa.eu/inform-index"],
    ["NASA Earthdata", "https://www.earthdata.nasa.gov/"],
    ["Copernicus Data Space", "https://dataspace.copernicus.eu/"],
    ["Copernicus Climate Data Store", "https://cds.climate.copernicus.eu/"],
    ["NOAA NCEI", "https://www.ncei.noaa.gov/"],
    ["USGS Earthquake Hazards", "https://earthquake.usgs.gov/"],
    ["WorldPop", "https://www.worldpop.org/"],
    ["NASA SEDAC", "https://sedac.ciesin.columbia.edu/"],
    ["World Bank Open Data", "https://data.worldbank.org/"],
    ["OpenAlex", "https://openalex.org/"],
    ["Crossref", "https://search.crossref.org/"],
    ["DOAJ", "https://doaj.org/"],
    ["Zenodo", "https://zenodo.org/"]
  ];
  const learningResources = [
    ["FAO eLearning · free; badge varies", "https://elearning.fao.org/"],
    ["InforMEA · free certificates on most courses", "https://elearning.informea.org/"],
    ["UNU Earth Observation · free certificate", "https://lc.unu.edu/courses/course-v1:UNOOSA+OOSA-01+2026-T2/about"],
    ["UNITAR / UNDRR · DELTA Resilience", "https://event.unitar.org/full-catalog/tracking-hazardous-events-and-losses-damages-delta-resilience"],
    ["UNSSC · Resilient Urban Futures", "https://www.unssc.org/courses/learning-journey-securing-resilient-urban-futures-vision-action"],
    ["Esri MOOCs · free completion certificate", "https://www.esri.com/en-us/training/catalog/live-training-seminars-moocs"],
    ["WMO ETRP · free; badge varies by course", "https://etrp.wmo.int/"],
    ["FEMA Independent Study · free completion record", "https://training.fema.gov/is/"],
    ["UN CC:eLearn · free learning; many certificates paid", "https://unccelearn.org/"],
    ["World Bank Open Learning Campus · credential varies", "https://olc.worldbank.org/"]
  ];
  const resourceSection = (title, items) => (
    <section>
      <div className="mhrp-network-title"><b>{title}</b><span>Official data & learning providers</span></div>
      <div className="mhrp-network-social">{items.map(([name, url]) => <a href={url} key={url} target="_blank" rel="noopener noreferrer"><span className="mhrp-resource-mark" aria-hidden="true">↗</span><span>{name}</span></a>)}</div>
    </section>
  );
  return (
    <footer className="mhrp-network-footer">
      <div className="mhrp-network-head"><a href="https://m-amin-saleh-ahmadi.github.io/" className="mhrp-network-brand">M.A.S.A.<small>ENGINEERING · RESEARCH · DIGITAL PLATFORMS</small></a><a href="https://m-amin-saleh-ahmadi.github.io/sites.html">All Websites ↗</a></div>
      <section><div className="mhrp-network-title"><b>Websites & Platforms</b><span>One Connected Network</span></div><div className="mhrp-network-sites">{websites.map(([name,url,icon])=><a href={url} key={name}><i aria-hidden="true">{icon}</i><span>{name}</span><em>↗</em></a>)}</div></section>
      <section><div className="mhrp-network-title"><b>Social & Professional Profiles</b><span>Official Public Channels</span></div><div className="mhrp-network-social">{socials.map(([name,url,icon])=><a href={url} key={name} target="_blank" rel="noopener noreferrer"><img src={"https://cdn.simpleicons.org/"+icon+"/dce9f2"} alt="" loading="lazy"/><span>{name}</span></a>)}</div></section>
      {resourceSection("Scientific Databases & Authoritative Data", dataResources)}
      {resourceSection("Specialist Learning & Credentials", learningResources)}
      <div className="mhrp-network-bottom"><span>© M.A.S.A. · Mohammad Amin Saleh Ahmadi</span><span>MHRP · Multi-Hazard Risk Planning</span></div>
    </footer>
  );
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}<NetworkFooter /></body>
    </html>
  );
}
