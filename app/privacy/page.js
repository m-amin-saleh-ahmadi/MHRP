import Link from "next/link";

const sections = [
  {
    title: "1. Who operates MHRP",
    body: "MHRP (Multi-Hazard Risk Planning) is an independently maintained knowledge and research-information website. It is not an official website of LinkedIn, the United Nations, or any other institution mentioned on the website. For privacy questions, contact the site maintainer through the LinkedIn profile or the public MHRP repository linked below."
  },
  {
    title: "2. Information processed when you visit",
    body: "The website is hosted through GitHub Pages. Like other web-hosting services, the hosting provider may process technical information needed to deliver and secure the website, such as IP address, browser and device information, request timestamps, and requested resources, subject to the provider’s own policies. The website may load typography from Google Fonts; when that service is requested, Google may receive technical connection information. MHRP does not currently require visitors to create an account or submit personal information to browse its public pages."
  },
  {
    title: "3. Cookies, analytics and advertising",
    body: "MHRP does not intentionally operate a visitor-account system, behavioural advertising programme, or first-party analytics profile on this static website. Hosting, embedded resources, or external websites may use their own technical storage or cookies under their respective policies. No claim is made that third-party infrastructure never uses cookies or server logs."
  },
  {
    title: "4. Social-media and LinkedIn information",
    body: "MHRP may display links to public social-media posts and public professional or institutional information. The maintainer has connected Buffer channels for LinkedIn, Mastodon and Substack. A read-only inventory returned one published LinkedIn post, which is displayed as a curated snapshot; unpublished drafts were excluded. Metricool identifies a connected Bluesky account, but the currently available connector functions expose account metadata, analytics and scheduled/library content rather than historical published-post retrieval. Channel connection does not mean every network post is synchronised. MHRP includes a separate Vercel-hosted OAuth backend, but the LinkedIn integration remains inactive until the operator configures the LinkedIn Developer application credentials, exact redirect URI and approved permissions. If enabled, the backend uses an OAuth authorization-code flow and stores the access token in an encrypted, HttpOnly, Secure cookie on the Vercel origin; tokens are not exposed to browser JavaScript. The backend requests only scopes configured for the application and does not automatically access private member data. The maintainer has also requested a LinkedIn account archive; no archive import is active until the account holder downloads and supplies the file for review. Only public, published, relevant content may be considered for the public website. Private messages, contacts, connection details, and sensitive account records are excluded. MHRP will not request or intentionally collect LinkedIn passwords."
  },
  {
    title: "5. Sources, accuracy and external links",
    body: "MHRP curates links and information from scientific publishers, public agencies, universities, data portals and social platforms. Automated public-feed adapters retrieve disaster alerts and event metadata from GDACS, official weather-warning feeds listed by the WMO Severe Weather Information Centre, earthquake records from the USGS, natural-event metadata from NASA EONET, and research preprints from arXiv. Feed records retain source attribution, dates and original links; arXiv items are preprints and are not represented as peer-reviewed. ReliefWeb is not queried until its API appname requirement is satisfied. External websites are operated independently and have their own privacy practices. MHRP is not responsible for their content, security, or data-handling practices. Information is provided for research, education and knowledge-sharing; it should be checked against the original source before being relied upon."
  },
  {
    title: "6. Purpose and legal basis",
    body: "Personal data, if incidentally processed through hosting or a future authorised integration, is handled only to operate, secure, maintain and improve the website and to provide the functions described here. Where applicable, processing is based on legitimate interests in operating a secure informational website, consent or authorisation for optional integrations, and compliance with legal obligations. The applicable legal basis depends on the specific processing activity and jurisdiction."
  },
  {
    title: "7. Sharing and international transfers",
    body: "MHRP does not sell personal information. Technical data may be processed by service providers needed to host or deliver the website, including GitHub and Google Fonts, under their respective terms and privacy policies. These providers may process information in countries outside your country of residence. Any future integration will be limited to the providers and data flows necessary for its operation."
  },
  {
    title: "8. Retention and deletion",
    body: "MHRP does not maintain a visitor account database. Publicly available or authorised social content displayed on the site may remain in the website repository until it is updated or removed. If you are the author or account holder and want content removed, contact the maintainer using the links below and identify the relevant page or post. Technical logs held by hosting providers are subject to those providers’ retention policies."
  },
  {
    title: "9. Your privacy rights",
    body: "Depending on your location, you may have rights to request access, correction, deletion, restriction, objection, or portability of personal data, and to lodge a complaint with a competent supervisory authority. To make a request concerning information controlled by MHRP, contact the maintainer through the LinkedIn profile below. Requests concerning data held by GitHub, Google, LinkedIn or another external provider must also be directed to that provider."
  },
  {
    title: "10. Children",
    body: "MHRP is a general research and professional information resource and is not designed to solicit personal information from children. Visitors should not submit sensitive personal information through public channels."
  },
  {
    title: "11. Changes to this policy",
    body: "This policy may be updated when website features, service providers, or applicable requirements change. The effective date at the top of this page will be revised when material changes are made. The version published at this URL is the current version."
  }
];

export const metadata = {
  title: "Privacy Policy | MHRP",
  description: "Privacy information for the Multi-Hazard Risk Planning (MHRP) website."
};

export default function PrivacyPolicy() {
  return (
    <main style={{ minHeight: "100vh", background: "#f6f8f6", color: "#152a36", padding: "36px 20px 72px" }}>
      <article style={{ maxWidth: 900, margin: "0 auto" }}>
        <Link href="../" style={{ color: "#0c8b82", fontWeight: 700, fontSize: 13 }}>← Back to MHRP</Link>
        <header style={{ padding: "54px 0 30px", borderBottom: "1px solid #dce5e7" }}>
          <div style={{ color: "#0c8b82", fontSize: 11, fontWeight: 800, letterSpacing: 2 }}>MHRP · MULTI-HAZARD RISK PLANNING</div>
          <h1 style={{ fontSize: "clamp(36px, 6vw, 58px)", lineHeight: 1.08, margin: "16px 0", letterSpacing: -2 }}>Privacy Policy</h1>
          <p style={{ color: "#60717b", lineHeight: 1.8, maxWidth: 720 }}>This notice explains how the MHRP website handles information when you visit the site and how publicly available or specifically authorised social content may be presented.</p>
          <p style={{ color: "#60717b", fontSize: 13, marginTop: 22 }}><strong>Effective date:</strong> 24 December 2026 · <strong>Last reviewed:</strong> 24 December 2026</p>
        </header>
        <div style={{ background: "#e8f0ed", border: "1px solid #dce8e2", borderRadius: 10, padding: 18, margin: "24px 0", lineHeight: 1.75, fontSize: 14 }}>
          <strong>Current integration status:</strong> Buffer currently reports three connected channels and one published LinkedIn post available for display. Metricool identifies a connected Bluesky account but does not expose historical published-post retrieval through the available connector functions. Public-feed adapters cover GDACS, WMO SWIC/IRIMO, USGS, NASA EONET and arXiv. LinkedIn OAuth/API access is not active; the requested LinkedIn archive has not yet been imported. Drafts, private messages, contact lists and sensitive account records are not published.
        </div>
        <div style={{ display: "grid", gap: 25, paddingTop: 12 }}>
          {sections.map((section) => (
            <section key={section.title}>
              <h2 style={{ fontSize: 20, margin: "0 0 9px", letterSpacing: -0.4 }}>{section.title}</h2>
              <p style={{ color: "#52666e", fontSize: 15, lineHeight: 1.85, margin: 0 }}>{section.body}</p>
            </section>
          ))}
        </div>
        <section style={{ marginTop: 34, padding: 22, background: "#102d3b", color: "#fff", borderRadius: 10 }}>
          <h2 style={{ fontSize: 20, marginTop: 0 }}>Contact</h2>
          <p style={{ color: "#c5d5d5", lineHeight: 1.8, fontSize: 14 }}>For privacy requests relating to MHRP, contact the maintainer through the professional profile or repository below. Please do not post sensitive personal information in a public issue.</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 18, fontSize: 13, fontWeight: 700 }}>
            <a href="https://www.linkedin.com/in/mohammad-amin-saleh-ahmadi-681a10a7/" target="_blank" rel="noreferrer" style={{ color: "#9ce0d0" }}>Maintainer’s LinkedIn ↗</a>
            <a href="https://github.com/m-amin-saleh-ahmadi/MHRP" target="_blank" rel="noreferrer" style={{ color: "#9ce0d0" }}>MHRP GitHub repository ↗</a>
          </div>
        </section>
        <footer style={{ borderTop: "1px solid #dce5e7", marginTop: 34, paddingTop: 18, color: "#809096", fontSize: 12 }}>
          © 2026 MHRP — Multi-Hazard Risk Planning. Independent knowledge and research-information project.
        </footer>
      </article>
    </main>
  );
}
