"use client";

import { useEffect, useState } from "react";

const FEED = "https://m-amin-saleh-ahmadi.github.io/apify/data/latest.json";
const ATOM = "https://m-amin-saleh-ahmadi.github.io/daily-research-feed.xml";
const MATCH = /multi.hazard|multi risk|compound|cascading|disaster|risk reduction|resilience|early warning|preparedness|response|recovery|humanitarian|climate adaptation|natech|lessons learned|flood|earthquake|wildfire|drought/i;

function safeUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.href : "";
  } catch {
    return "";
  }
}
function formatDate(value) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "Date not supplied" : date.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
}

export default function SiteIntelligence() {
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState("Loading verified MHRP research and technology updates…");

  useEffect(() => {
    let active = true;
    async function load() {
      const records = [];
      const seen = new Set();
      const add = (record) => {
        const title = String(record.title || record.name || "").trim();
        const url = safeUrl(record.url || record.link || "");
        if (!title || !url || seen.has(title.toLowerCase())) return;
        const description = String(record.description || record.summary || record.snippet || "");
        const tags = Array.isArray(record.tags) ? record.tags.join(" ") : String(record.tags || "");
        if (!MATCH.test([title, description, tags, record.type, record.category].join(" "))) return;
        seen.add(title.toLowerCase());
        records.push({
          title, url, description,
          date: record.publishedAt || record.published || record.date || record.updated || "",
          type: record.type || record.source_type || record.category || "Research & technology",
          source: record.source || record.publisher || "Primary source",
          verification: record.verified === true || record.review_status === "approved" || record.verification_status === "verified" || record.status === "verified" ? "Reviewed feed record" : "Editorial digest · not independently verified"
        });
      };
      const results = await Promise.allSettled([
        fetch(FEED, { cache: "no-store" }),
        fetch(ATOM, { cache: "no-store" })
      ]);
      if (results[0].status === "fulfilled" && results[0].value.ok) {
        const data = await results[0].value.json();
        for (const record of Array.isArray(data.records) ? data.records : []) {
          const verified = record.verified === true || record.review_status === "approved" || record.verification_status === "verified" || record.status === "verified";
          if (verified) add(record);
        }
      }
      if (results[1].status === "fulfilled" && results[1].value.ok) {
        const xml = new DOMParser().parseFromString(await results[1].value.text(), "application/xml");
        for (const entry of Array.from(xml.querySelectorAll("entry"))) {
          const link = entry.querySelector('link[rel="alternate"]')?.getAttribute("href") || entry.querySelector("link")?.getAttribute("href") || "";
          add({
            title: entry.querySelector("title")?.textContent,
            url: link,
            description: entry.querySelector("summary")?.textContent,
            date: entry.querySelector("published")?.textContent || entry.querySelector("updated")?.textContent,
            type: "Editorial research digest",
            source: "M.A.S.A. Research Brief",
            verification: "Editorial digest · not independently verified",
            tags: Array.from(entry.querySelectorAll("category")).map((node) => node.getAttribute("term")).join(" ")
          });
        }
      }
      records.sort((a, b) => Date.parse(b.date || 0) - Date.parse(a.date || 0));
      if (!active) return;
      setItems(records.slice(0, 4));
      const reviewedCount = records.filter((record) => record.verification === "Reviewed feed record").length;
      setStatus(records.length ? `MHRP specialist scope · ${Math.min(records.length, 4)} relevant item(s), ${reviewedCount} reviewed feed record(s)` : "MHRP specialist scope · no qualifying item in the current feed");
    }
    load().catch(() => {
      if (active) setStatus("The intelligence feed is temporarily unavailable.");
    });
    return () => { active = false; };
  }, []);

  return (
    <section className="mhrp-site-intelligence" aria-labelledby="mhrp-intelligence-title">
      <div className="mhrp-network-title">
        <b id="mhrp-intelligence-title">Latest Multi-Hazard Intelligence</b>
        <span>{status}</span>
      </div>
      <p className="mhrp-intelligence-intro">Verified research, specialist technologies, software releases, authoritative technical news and implementation opportunities relevant to multi-hazard risk planning and resilience.</p>
      <div className="mhrp-intelligence-grid">
        {items.length ? items.map((item) => (
          <article className="mhrp-intelligence-card" key={item.url}>
            <div className="mhrp-intelligence-meta"><span>{item.type}</span><time>{formatDate(item.date)}</time></div>
            <h3><a href={item.url} target="_blank" rel="noopener noreferrer">{item.title} ↗</a></h3>
            {item.description ? <p>{item.description}</p> : null}
            <small>{item.source} · {item.verification}</small>
          </article>
        )) : <p className="mhrp-intelligence-empty">No newly verified items currently match MHRP’s specialist scope. The section will populate as eligible, source-checked records enter the central research feed; unrelated items are not substituted.</p>}
      </div>
      <div className="mhrp-intelligence-actions">
        <a href="https://m-amin-saleh-ahmadi.github.io/intelligence/">Open live research & opportunity search ↗</a>
        <a href={ATOM}>Atom research feed ↗</a>
      </div>
      <small className="mhrp-intelligence-note">Source type and publication date are displayed where available. Confirm technical claims against the linked primary source.</small>
    </section>
  );
}
