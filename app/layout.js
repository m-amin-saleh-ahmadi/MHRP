import Script from "next/script";
import "./globals.css";
import SiteIntelligence from "./site-intelligence";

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

function NetworkHeader() {
  const groups = [
    ["Fractal", [
      ["Main portal", "https://m-amin-saleh-ahmadi.github.io/"],
      ["Systems workspace", "https://m-amin-saleh-ahmadi.github.io/Fractal/"],
      ["Network map", "https://m-amin-saleh-ahmadi.github.io/network/"],
      ["Network tree", "https://m-amin-saleh-ahmadi.github.io/network/tree.html"],
      ["Fractal Creation Tree · PINN & Planning", "https://m-amin-saleh-ahmadi.github.io/network/creation-tree.html"],
      ["Autonomous Fractal Agent", "https://m-amin-saleh-ahmadi.github.io/agent/"],
      ["Singular Control Hub", "https://m-amin-saleh-ahmadi.github.io/hub/"]
    ]],
    ["R&D", [
      ["R&D overview", "https://m-amin-saleh-ahmadi.github.io/R-D/"],
      ["Field Methods", "https://m-amin-saleh-ahmadi.github.io/R-D/field-methods.html"],
      ["Research operations", "https://m-amin-saleh-ahmadi.github.io/R-D/research-operations.html"]
    ]],
    ["Risk", [
      ["Risk overview", "https://m-amin-saleh-ahmadi.github.io/Risk/"],
      ["Decision Lab", "https://m-amin-saleh-ahmadi.github.io/Risk/decision-lab.html"],
      ["RiskChanges GIS", "https://m-amin-saleh-ahmadi.github.io/riskchanges/"]
    ]],
    ["QC", [
      ["QC engineering", "https://m-amin-saleh-ahmadi.github.io/QC/"],
      ["Coating Science Lab", "https://m-amin-saleh-ahmadi.github.io/QC/coating-science-lab.html"]
    ]],
    ["CEE", [
      ["CEE examination workspace", "https://m-amin-saleh-ahmadi.github.io/CEE/"],
      ["Technical guide & equations", "https://m-amin-saleh-ahmadi.github.io/CEE/guide.html"],
      ["Worked examples", "https://m-amin-saleh-ahmadi.github.io/CEE/worked-examples.html"]
    ]],
    ["MHRP", [
      ["MHRP overview", "https://m-amin-saleh-ahmadi.github.io/MHRP/"],
      ["Singular PINN + Statistical Risk Engine", "https://m-amin-saleh-ahmadi.github.io/MHRP/singular-risk-engine/"],
      ["Methodology Lab", "https://m-amin-saleh-ahmadi.github.io/MHRP/methodology-lab.html"],
      ["Planning guide", "https://m-amin-saleh-ahmadi.github.io/MHRP/mhrp-planning-guide.html"],
      ["Structural Resilience & Multi-Hazard Fusion", "https://m-amin-saleh-ahmadi.github.io/MHRP/structural-resilience/"],
      ["SDE · Data Fusion & Quantum ML", "https://m-amin-saleh-ahmadi.github.io/MHRP/sde/data-fusion-quantum-ml.html"],
      ["SDE Structural Engineering", "https://m-amin-saleh-ahmadi.github.io/MHRP/sde/"]
    ]],
    ["Intelligence", [
      ["All Websites", "https://m-amin-saleh-ahmadi.github.io/sites.html"],
      ["Network architecture", "https://m-amin-saleh-ahmadi.github.io/network/"],
      ["Relations Explorer", "https://m-amin-saleh-ahmadi.github.io/network/relations.html"],
      ["Site Search", "https://m-amin-saleh-ahmadi.github.io/hub/#search"],
      ["Data & API Hub", "https://m-amin-saleh-ahmadi.github.io/data-hub.html"],
      ["Data Fusion & Quantum ML", "https://m-amin-saleh-ahmadi.github.io/MHRP/sde/data-fusion-quantum-ml.html"],
      ["Site Admin", "/MHRP/control/"],
      ["Network Intelligence", "/MHRP/network-intelligence/"]
    ]],
    ["Research", [
      ["Live Research Search", "https://m-amin-saleh-ahmadi.github.io/intelligence/"],
      ["Daily Research Brief", "https://m-amin-saleh-ahmadi.github.io/daily-research-news.html"],
      ["Research Digest", "https://m-amin-saleh-ahmadi.github.io/social/intelligence.html"],
      ["Scientific Data Hub", "https://m-amin-saleh-ahmadi.github.io/data-hub-science.html"]
    ]]
  ];
  return (
    <div className="masa-networkbar">
      <div className="masa-networkbar-inner">
        <a className="masa-network-brand" href="https://m-amin-saleh-ahmadi.github.io/" aria-label="M.A.S.A. home">M.A.S.A.</a>
        <span className="masa-network-caption">Engineering intelligence · connected specialist network</span>
        <nav className="masa-network-links" aria-label="M.A.S.A. accordion navigation">
          {groups.map(([label, items]) => (
            <details className="masa-network-menu" name="masa-top-navigation" key={label}>
              <summary>{label}</summary>
              <div className="masa-rd-panel" aria-label={label + " menu"}>
                <span className="masa-rd-heading">{label.toUpperCase()} · NETWORK PATHWAYS</span>
                {items.map(([title, url]) => <a href={url} key={title}>{title}</a>)}
              </div>
            </details>
          ))}
        </nav>
      </div>
    </div>
  );
}

function NetworkFooter() {
  const websites = [
    ["Fractal Core · Canonical Portal", "https://m-amin-saleh-ahmadi.github.io/", "⌘"],
    ["Singular Control Hub", "https://m-amin-saleh-ahmadi.github.io/hub/", "◎"],
    ["Autonomous Fractal Agent", "https://m-amin-saleh-ahmadi.github.io/agent/", "✧"],
    ["Bilingual Intelligent Search", "https://m-amin-saleh-ahmadi.github.io/hub/#search", "⌕"],
    ["R-D · Research", "https://m-amin-saleh-ahmadi.github.io/R-D/", "⌘"],
    ["Risk", "https://m-amin-saleh-ahmadi.github.io/Risk/", "◈"],
    ["QC", "https://m-amin-saleh-ahmadi.github.io/QC/", "✓"],
    ["CEE", "https://m-amin-saleh-ahmadi.github.io/CEE/", "▤"],
    ["MHRP", "https://m-amin-saleh-ahmadi.github.io/MHRP/", "◎"],
    ["Structural Resilience & Multi-Hazard Fusion", "https://m-amin-saleh-ahmadi.github.io/MHRP/structural-resilience/", "⌘"],
    ["SDE · Structural Engineering", "https://m-amin-saleh-ahmadi.github.io/MHRP/sde/", "⌂"],
    ["Fractal · Systems Engineering", "https://m-amin-saleh-ahmadi.github.io/Fractal/", "⌘"],
    ["Fractal Relations Explorer", "https://m-amin-saleh-ahmadi.github.io/network/relations.html", "⌘"],
    ["Fractal Federation Architecture", "https://m-amin-saleh-ahmadi.github.io/docs/FRACTAL_FEDERATION_ARCHITECTURE.md", "⌘"],
    ["Fractal Flow Model", "https://m-amin-saleh-ahmadi.github.io/data/fractal-flow-model.json", "⌘"],
    ["Open Scientific API Lab", "https://m-amin-saleh-ahmadi.github.io/open-data-api-lab.html", "⌗"],
    ["Data Hub", "https://m-amin-saleh-ahmadi.github.io/data-hub.html", "⌗"],
    ["Operator Workspace", "https://m-amin-saleh-ahmadi.github.io/operator-workspace.html", "⚙"],
    ["MHRP Calculation Tools", "https://m-amin-saleh-ahmadi.github.io/MHRP/tools/", "∑"],
    ["Daily Research & Engineering Brief", "https://m-amin-saleh-ahmadi.github.io/daily-research-news.html", "▣"],
    ["Live Research & Opportunity Search", "https://m-amin-saleh-ahmadi.github.io/intelligence/", "⌕"],
    ["Network Map", "https://m-amin-saleh-ahmadi.github.io/network/", "⌘"],
    ["Fractal Website & Repository Tree", "https://m-amin-saleh-ahmadi.github.io/network/tree.html", "⌘"],
    ["Fractal Creation Tree · PINN & Planning", "https://m-amin-saleh-ahmadi.github.io/network/creation-tree.html", "⌘"],
    ["Social Intelligence Hub", "https://m-amin-saleh-ahmadi.github.io/social/", "◎"],
    ["Unified Control Center", "https://m-amin-saleh-ahmadi.github.io/social/control-center.html", "⚙"],
    ["Research Intelligence Digest", "https://m-amin-saleh-ahmadi.github.io/social/intelligence.html", "◷"],
    ["Daily Research & Engineering Brief", "https://m-amin-saleh-ahmadi.github.io/daily-research-news.html", "▣"],
    ["Research Updates · Atom Feed", "https://m-amin-saleh-ahmadi.github.io/daily-research-feed.xml", "◌"]
  ];
  const socials = [
    ["LinkedIn", "https://www.linkedin.com/in/mohammad-amin-saleh-ahmadi-681a10a7", "linkedin"],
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
    ["SlideShare", "https://es.slideshare.net/aminsalehahmadi", "slideshare"],
    ["GitHub Pages · M.A.S.A. Network", "https://m-amin-saleh-ahmadi.github.io/", "github"],
    ["Publons · Researcher Profile", "https://publons.com/researcher/1611609/mohammad-amin-saleh-ahmadi/", "publons"],
    ["DRI Connect · Professional Profile", "https://driconnect.cdri.world/my-profile/849-mohammad-amin-saleh-ahmadi", "link"]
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
  const relatedPaths = [
    ["R-D · Hazard science & geospatial methods", "https://m-amin-saleh-ahmadi.github.io/R-D/", "⌘"],
    ["Risk · Probabilistic analysis & decision support", "https://m-amin-saleh-ahmadi.github.io/Risk/", "◈"],
    ["QC · Infrastructure asset integrity", "https://m-amin-saleh-ahmadi.github.io/QC/", "✓"],
    ["CEE · Civil engineering fundamentals", "https://m-amin-saleh-ahmadi.github.io/CEE/", "▤"],
    ["Fractal · Systems engineering", "https://m-amin-saleh-ahmadi.github.io/Fractal/", "⌘"],
    ["Relations Explorer · Cross-site dependency graph", "https://m-amin-saleh-ahmadi.github.io/network/relations.html", "⌘"],
    ["Fractal · Engineering Intelligence", "https://m-amin-saleh-ahmadi.github.io/", "⌘"]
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
  const fractalTree = {
    title: "M.A.S.A. · Singular Fractal Core",
    url: "https://m-amin-saleh-ahmadi.github.io/",
    children: [
      { title: "Research & systems science", url: "https://m-amin-saleh-ahmadi.github.io/R-D/", children: [
        { title: "R-D · Website", url: "https://m-amin-saleh-ahmadi.github.io/R-D/" },
        { title: "R-D · GitHub source", url: "https://github.com/m-amin-saleh-ahmadi/R-D" },
        { title: "Daily Research & Engineering Brief", url: "https://m-amin-saleh-ahmadi.github.io/daily-research-news.html" },
        { title: "Research Updates · Atom Feed", url: "https://m-amin-saleh-ahmadi.github.io/daily-research-feed.xml" },
        { title: "Risk · Website", url: "https://m-amin-saleh-ahmadi.github.io/Risk/" },
        { title: "Risk · GitHub source", url: "https://github.com/m-amin-saleh-ahmadi/Risk" },
        { title: "MHRP · Website", url: "https://m-amin-saleh-ahmadi.github.io/MHRP/" },
        { title: "MHRP · GitHub source", url: "https://github.com/m-amin-saleh-ahmadi/MHRP" },
        { title: "Fractal · Systems engineering", url: "https://m-amin-saleh-ahmadi.github.io/Fractal/" }
      ]},
      { title: "Applied engineering & professional practice", url: "https://m-amin-saleh-ahmadi.github.io/QC/", children: [
        { title: "QC · Website", url: "https://m-amin-saleh-ahmadi.github.io/QC/" },
        { title: "QC · GitHub source", url: "https://github.com/m-amin-saleh-ahmadi/QC" },
        { title: "CEE · Website", url: "https://m-amin-saleh-ahmadi.github.io/CEE/" },
        { title: "CEE · GitHub source", url: "https://github.com/m-amin-saleh-ahmadi/CEE" }
      ]},
      { title: "Data, software & knowledge infrastructure", url: "https://m-amin-saleh-ahmadi.github.io/data-hub.html", children: [
        { title: "Autonomous Fractal Engineering Agent", url: "https://m-amin-saleh-ahmadi.github.io/agent/" },
        { title: "Bilingual Intelligent Site Search", url: "https://m-amin-saleh-ahmadi.github.io/hub/#search" },
        { title: "Versioned Specialist Skill Registry", url: "https://m-amin-saleh-ahmadi.github.io/data/agent-skills.json" },
        { title: "Open Data & API Hub", url: "https://m-amin-saleh-ahmadi.github.io/data-hub.html" },
        { title: "Open Scientific API Lab", url: "https://m-amin-saleh-ahmadi.github.io/open-data-api-lab.html" },
        { title: "Network Map", url: "https://m-amin-saleh-ahmadi.github.io/network/" },
        { title: "Fractal Relations Explorer", url: "https://m-amin-saleh-ahmadi.github.io/network/relations.html" },
        { title: "Social Intelligence Hub", url: "https://m-amin-saleh-ahmadi.github.io/social/" },
        { title: "Unified Control Center", url: "https://m-amin-saleh-ahmadi.github.io/social/control-center.html" },
        { title: "Main · GitHub source", url: "https://github.com/m-amin-saleh-ahmadi/m-amin-saleh-ahmadi.github.io" }
      ]},
      { title: "Social & professional identity", url: "https://github.com/m-amin-saleh-ahmadi", children: [
        { title: "GitHub", url: "https://github.com/m-amin-saleh-ahmadi" },
        { title: "LinkedIn", url: "https://www.linkedin.com/in/mohammad-amin-saleh-ahmadi-681a10a7" },
        { title: "Telegram · Disaster Engineering", url: "https://t.me/disaster_engineering" },
        { title: "Telegram · Rehabilitation", url: "https://t.me/rehabillation" },
        { title: "Instagram · Disasters Engineering", url: "https://www.instagram.com/disasters.engineering/" },
        { title: "Instagram · M.A.S.A. QC", url: "https://www.instagram.com/m.a.s.a.qc/" },
        { title: "TikTok · Disasters Engineering", url: "https://www.tiktok.com/@Disasters_Engineering" },
        { title: "YouTube", url: "https://www.youtube.com/@mohammad.amin.saleh.ahmadi" },
        { title: "Mastodon", url: "https://techhub.social/@Disasters" },
        { title: "Substack", url: "https://substack.com/profile/121726981" },
        { title: "Bluesky", url: "https://bsky.app/profile/disasters.bsky.social" },
        { title: "ResearchGate", url: "https://www.researchgate.net/profile/Mohammad_Amin_Saleh_Ahmadi" },
        { title: "Academia.edu", url: "https://tehran.academia.edu/aminsalehahmadiutacir" },
        { title: "SlideShare", url: "https://es.slideshare.net/aminsalehahmadi" },
        { title: "GitHub Pages · M.A.S.A. Network", url: "https://m-amin-saleh-ahmadi.github.io/" },
        { title: "Publons · Researcher Profile", url: "https://publons.com/researcher/1611609/mohammad-amin-saleh-ahmadi/" },
        { title: "DRI Connect · Professional Profile", url: "https://driconnect.cdri.world/my-profile/849-mohammad-amin-saleh-ahmadi" }
      ]}
    ]
  };
  const renderFractalNode = (node) => (
    <li key={node.url + node.title}>
      <a href={node.url}>{node.title}</a>
      {node.children?.length ? <ul>{node.children.map(renderFractalNode)}</ul> : null}
    </li>
  );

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
      <SiteIntelligence />
      <section><div className="mhrp-network-title"><b>Social & Professional Profiles</b><span>Official Public Channels</span></div><div className="mhrp-network-social">{socials.map(([name,url,icon])=><a href={url} key={name} target="_blank" rel="noopener noreferrer"><img src={"https://cdn.simpleicons.org/"+icon+"/dce9f2"} alt="" loading="lazy"/><span>{name}</span></a>)}</div></section>
      <section className="mhrp-fractal"><div className="mhrp-network-title"><b>Fractal Network Architecture</b><span>Root → domains → sites → repositories / channels</span></div><ul className="mhrp-fractal-tree"><li className="mhrp-fractal-root"><a href={fractalTree.url}>{fractalTree.title}</a><ul>{fractalTree.children.map(renderFractalNode)}</ul></li></ul></section>
      <section className="mhrp-related-pathways"><div className="mhrp-network-title"><b>Related Technical Pathways</b><span>Reciprocal references across the M.A.S.A. research and engineering network</span></div><div className="mhrp-network-sites">{relatedPaths.map(([name,url,icon])=><a href={url} key={url}><i aria-hidden="true">{icon}</i><span>{name}</span><em>↗</em></a>)}</div><p className="mhrp-related-note">Use these cross-domain links to trace methods, engineering evidence and implementation pathways. Scientific claims and operational decisions must still be supported by the primary sources cited in the relevant page.</p></section>
      
      {resourceSection("Scientific Databases & Authoritative Data", dataResources)}
      {resourceSection("Specialist Learning & Credentials", learningResources)}
      <div className="mhrp-network-bottom"><span>© M.A.S.A. · Mohammad Amin Saleh Ahmadi</span><span>MHRP · Multi-Hazard Risk Planning</span></div>
    </footer>
  );
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body><NetworkHeader />{children}<NetworkFooter /><Script id="mhrp-canonical-fractal-tree" strategy="afterInteractive">{`(function(){
const base="https://m-amin-saleh-ahmadi.github.io/";
const allowed=["github.com","linkedin.com","t.me","instagram.com","youtube.com","tiktok.com","techhub.social","substack.com","bsky.app","researchgate.net","academia.edu","slideshare.net","publons.com","cdri.world"];
const esc=function(v){return String(v??"").replace(/[&<>"]/g,function(c){return c==="&"?"&amp;":c==="<"?"&lt;":c===">"?"&gt;":"&quot;"})};
const safe=function(raw){try{const u=new URL(raw,base);if(u.protocol!=="https:")return "";const internal=u.hostname==="m-amin-saleh-ahmadi.github.io";const external=allowed.some(function(d){return u.hostname===d||u.hostname.endsWith("."+d)});return internal||external?u.href:""}catch(_){return ""}};
const render=function(n){
 const title=n.label||n.id||"Node";
 const href=safe(n.url)||safe(n.site_url);
 const external=href&&!href.startsWith(base);
 const link=href?'<a href="'+esc(href)+'" title="'+(n.url?"Open registered route":"Open owning specialist website")+'"'+(external?' target="_blank" rel="noopener noreferrer"':'')+'>'+esc(title)+' ↗</a>':'<span class="mhrp-tree-label">'+esc(title)+'</span>';
 const status=n.status?'<small class="mhrp-tree-status">'+esc(n.status)+'</small>':"";
 const repo=n.repository||n.site_repository?'<small class="mhrp-tree-repo">'+esc(n.repository||n.site_repository)+'</small>':"";
 const children=n.children&&n.children.length?'<ul>'+n.children.map(render).join("")+'</ul>':"";
 return '<li class="mhrp-tree-node">'+link+status+repo+children+'</li>';
};
fetch(base+"data/network-tree.json",{cache:"no-store"}).then(function(r){if(!r.ok)throw Error("HTTP "+r.status);return r.json()}).then(function(data){
 const host=document.querySelector(".mhrp-fractal-tree");if(!host)return;
 const root=data.root;host.innerHTML='<li class="mhrp-fractal-root"><a href="'+esc(safe(root.url)||base)+'">'+esc(root.label)+'</a><ul>'+root.children.map(render).join("")+'</ul></li>';
 const subtitle=document.querySelector(".mhrp-fractal .mhrp-network-title span");if(subtitle)subtitle.textContent="Canonical registry · all sites, modules, repositories and social channels";
}).catch(function(e){console.warn("M.A.S.A. canonical tree fallback",e)});
})();`}</Script><Script src="https://m-amin-saleh-ahmadi.github.io/assets/js/masa-domain-explorer.js" strategy="afterInteractive" />
    <Script src="https://m-amin-saleh-ahmadi.github.io/assets/js/masa-singularity-contracts.js" strategy="afterInteractive" />
    <Script src="https://m-amin-saleh-ahmadi.github.io/assets/js/masa-singularity-core.js" strategy="afterInteractive" />
    <Script src="https://m-amin-saleh-ahmadi.github.io/assets/js/masa-dynamic-network.js" strategy="afterInteractive" /><Script src="https://m-amin-saleh-ahmadi.github.io/assets/js/masa-federation-bridge.js" strategy="afterInteractive" />
    <Script src="https://m-amin-saleh-ahmadi.github.io/assets/js/masa-engine-federation.js" strategy="afterInteractive" />
    <Script src="https://m-amin-saleh-ahmadi.github.io/assets/js/masa-learning-fabric.js" strategy="afterInteractive" />
    <Script src="https://m-amin-saleh-ahmadi.github.io/assets/js/masa-cognitive-core.js" strategy="afterInteractive" /><Script src="https://m-amin-saleh-ahmadi.github.io/assets/js/masa-federated-site.js" strategy="afterInteractive" /><Script src="https://m-amin-saleh-ahmadi.github.io/assets/js/masa-apify-feed.js" strategy="afterInteractive" data-apify-feed="" data-site="mhrp" />
    </body>
    </html>
  );
}
