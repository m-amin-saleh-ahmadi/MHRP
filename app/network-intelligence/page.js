'use client';

import { useMemo, useState } from "react";
import latestData from "../../data/latest.json";

const items = Array.isArray(latestData.items) ? latestData.items : [];
const categories = ["All", ...new Set(items.map((item) => item.category || "Unclassified"))];
const sources = [...new Set(items.map((item) => item.source || "Unknown"))].sort();

export default function NetworkIntelligencePage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [source, setSource] = useState("All");
  const [sort, setSort] = useState("newest");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      const text = [item.title, item.summary, item.source, item.category].join(" ").toLowerCase();
      return (!q || text.includes(q)) &&
        (category === "All" || item.category === category) &&
        (source === "All" || item.source === source);
    }).sort((a, b) => {
      const delta = new Date(b.publishedAt || 0).getTime() - new Date(a.publishedAt || 0).getTime();
      return sort === "newest" ? delta : -delta;
    });
  }, [query, category, source, sort]);

  const sourceCounts = useMemo(() => sources.map((name) => ({
    name, count: items.filter((item) => item.source === name).length
  })).sort((a, b) => b.count - a.count).slice(0, 8), []);
  const maxCount = Math.max(1, ...sourceCounts.map((item) => item.count));

  return (
    <main className="ni-shell">
      <div className="ni-top"><a href="/MHRP/">← MHRP knowledge hub</a><span>DATA SNAPSHOT · CLIENT-SIDE FILTERING</span></div>
      <header className="ni-hero">
        <p className="ni-kicker">MULTI-HAZARD INTELLIGENCE / EVIDENCE TO ACTION</p>
        <h1>Network Intelligence Explorer</h1>
        <p>Search, filter and compare the latest curated disaster, hazard and research records. This page reads the repository’s generated data snapshot; it does not claim second-by-second live monitoring.</p>
        <div className="ni-stats">
          <div><b>{items.length}</b><span>Indexed records</span></div>
          <div><b>{sources.length}</b><span>Source feeds</span></div>
          <div><b>{categories.length - 1}</b><span>Categories</span></div>
          <div><b>{new Date(latestData.generatedAt).toLocaleDateString("en-GB")}</b><span>Snapshot date</span></div>
        </div>
      </header>

      <section className="ni-grid">
        <aside className="ni-panel">
          <h2>Explore records</h2>
          <label>Keyword search<input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Earthquake, flood, climate…" /></label>
          <label>Hazard / topic<select value={category} onChange={(event) => setCategory(event.target.value)}>{categories.map((value) => <option key={value}>{value}</option>)}</select></label>
          <label>Source<select value={source} onChange={(event) => setSource(event.target.value)}><option>All</option>{sources.map((value) => <option key={value}>{value}</option>)}</select></label>
          <label>Sort order<select value={sort} onChange={(event) => setSort(event.target.value)}><option value="newest">Newest first</option><option value="oldest">Oldest first</option></select></label>
          <button className="ni-reset" onClick={() => { setQuery(""); setCategory("All"); setSource("All"); setSort("newest"); }}>Reset filters</button>
          <div className="ni-source-chart"><h3>Records by source</h3>{sourceCounts.map((item) => <div className="ni-source" key={item.name}><div><span>{item.name}</span><b>{item.count}</b></div><i><em style={{ width: (item.count / maxCount * 100) + "%" }} /></i></div>)}</div>
        </aside>

        <section className="ni-results">
          <div className="ni-results-head"><div><h2>Evidence stream</h2><p>{filtered.length} matching records · {items.length} total</p></div><span className="ni-status">Repository snapshot</span></div>
          {filtered.length ? filtered.map((item, index) => (
            <article className="ni-record" key={(item.url || item.title) + index}>
              <div className="ni-record-meta"><span>{item.category || "Unclassified"}</span><span>{item.source || "Unknown source"}</span><time>{item.publishedAt ? new Date(item.publishedAt).toLocaleString("en-GB") : "Date not supplied"}</time></div>
              <h3>{item.title || "Untitled record"}</h3>
              <p>{item.summary || "No summary supplied by source."}</p>
              {item.url ? <a href={item.url} target="_blank" rel="noreferrer">Open original source ↗</a> : <span className="ni-muted">No source URL supplied</span>}
            </article>
          )) : <div className="ni-empty">No records match these filters. Broaden the search or reset the filters.</div>}
        </section>
      </section>
      <footer className="ni-foot">Data generated at {new Date(latestData.generatedAt).toLocaleString("en-GB")} · Records retain source attribution. Verify source updates before operational decisions.</footer>
      <style jsx>{`
        .ni-shell{max-width:1240px;margin:0 auto;padding:28px 22px 70px;color:#eaf1f7}
        .ni-top{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;font-size:11px;color:#91a9bd}
        .ni-top a{color:#7ed4cb;text-decoration:none;font-weight:700}
        .ni-hero{padding:42px 0 25px}.ni-kicker{font:700 10px ui-monospace,monospace;letter-spacing:.16em;color:#69c9c0}
        h1{font-size:clamp(34px,5vw,58px);line-height:1.04;margin:12px 0;letter-spacing:-.04em}
        .ni-hero>p:not(.ni-kicker){max-width:800px;color:#b1c2d0}
        .ni-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:24px}
        .ni-stats div,.ni-panel,.ni-record{background:#122337;border:1px solid #2c4359;border-radius:12px;padding:14px}
        .ni-stats b{display:block;color:#70d2c8;font:700 22px ui-monospace,monospace}.ni-stats span{font-size:11px;color:#a8bac9}
        .ni-grid{display:grid;grid-template-columns:300px minmax(0,1fr);gap:14px;align-items:start}
        .ni-panel{position:sticky;top:15px}.ni-panel h2,.ni-results h2{font-size:18px;margin:0 0 13px}
        .ni-panel label{display:grid;gap:6px;margin:13px 0;color:#aebfcd;font-size:12px}
        input,select{width:100%;padding:10px;border-radius:8px;border:1px solid #3b536b;background:#091827;color:#eef5fa;font:inherit}
        .ni-reset{width:100%;border:1px solid #4d8c88;background:#1a4546;color:#eafffc;padding:10px;border-radius:8px;cursor:pointer;margin-top:5px}
        .ni-source-chart{border-top:1px solid #2c4359;margin-top:20px;padding-top:14px}.ni-source-chart h3{font-size:13px}
        .ni-source{margin:10px 0}.ni-source>div{display:flex;justify-content:space-between;font-size:11px;color:#b8c7d3}.ni-source i{display:block;height:5px;background:#263b50;border-radius:6px;margin-top:4px;overflow:hidden}.ni-source em{display:block;height:100%;background:#56bdb4;border-radius:6px}
        .ni-results-head{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin:2px 0 12px}.ni-results-head h2{margin:0}.ni-results-head p{margin:3px 0;color:#a8bac9;font-size:11px}
        .ni-status{font-size:10px;color:#8bd2c8;border:1px solid #356c69;border-radius:20px;padding:5px 9px}
        .ni-record{margin-bottom:9px}.ni-record-meta{display:flex;gap:9px;flex-wrap:wrap;font-size:10px;color:#8fa9bd}.ni-record-meta span:first-child{color:#7ed4cb}
        .ni-record h3{font-size:15px;margin:9px 0 5px}.ni-record p{font-size:12px;line-height:1.55;color:#b1c0cc;margin:0 0 9px}
        .ni-record a{font-size:11px;color:#80d2ca;text-decoration:none}.ni-muted,.ni-empty{color:#a7bac9;font-size:12px}.ni-empty{padding:28px;text-align:center;border:1px dashed #496075;border-radius:12px}
        .ni-foot{margin-top:20px;padding-top:14px;border-top:1px solid #2b4054;color:#91a7b9;font-size:10px}
        @media(max-width:850px){.ni-grid{grid-template-columns:1fr}.ni-panel{position:static}.ni-stats{grid-template-columns:repeat(2,1fr)}}
      `}</style>
    </main>
  );
}
