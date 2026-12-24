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
    ["Bluesky", "https://bsky.app/", "bluesky"],
    ["Academia.edu", "https://tehran.academia.edu/aminsalehahmadiutacir", "academiaedu"],
    ["SlideShare", "https://es.slideshare.net/aminsalehahmadi", "slideshare"]
  ];
  return (
    <footer className="mhrp-network-footer">
      <div className="mhrp-network-head"><a href="https://m-amin-saleh-ahmadi.github.io/" className="mhrp-network-brand">M.A.S.A.<small>ENGINEERING · RESEARCH · DIGITAL PLATFORMS</small></a><a href="https://m-amin-saleh-ahmadi.github.io/sites.html">All websites ↗</a></div>
      <section><div className="mhrp-network-title"><b>Websites & platforms · وب‌سایت‌ها و سکوها</b><span>One connected network · شبکه یکپارچه</span></div><div className="mhrp-network-sites">{websites.map(([name,url,icon])=><a href={url} key={name}><i aria-hidden="true">{icon}</i><span>{name}</span><em>↗</em></a>)}</div></section>
      <section><div className="mhrp-network-title"><b>Social & professional profiles · شبکه‌های اجتماعی و حرفه‌ای</b><span>Official public channels · کانال‌های عمومی</span></div><div className="mhrp-network-social">{socials.map(([name,url,icon])=><a href={url} key={name} target="_blank" rel="noopener noreferrer"><img src={"https://cdn.simpleicons.org/"+icon+"/dce9f2"} alt="" loading="lazy"/><span>{name}</span></a>)}</div></section>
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
