// MHRP feed adapter set v1.2: GDACS, WMO SWIC/IRIMO, USGS, NASA EONET and relevance-filtered arXiv.
// Each adapter emits source-level status and preserves the original item URL and timestamp.
import { writeFile, mkdir, readFile } from "node:fs/promises";

const now = new Date().toISOString();
const items = [];
const errors = [];
const sourceStatus = [];
const USER_AGENT = "MHRP-Research-Portal/1.1 (+https://m-amin-saleh-ahmadi.github.io/MHRP/)";

function decodeXml(value = "") {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&#39;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([\da-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

function xmlField(xml, tag) {
  const match = xml.match(new RegExp("<(?:[\\w.-]+:)?" + tag + "(?:\\s[^>]*)?>([\\s\\S]*?)</(?:[\\w.-]+:)?" + tag + ">", "i"));
  return match ? decodeXml(match[1]) : "";
}

async function get(url, source) {
  const response = await fetch(url, {
    headers: { "user-agent": USER_AGENT, accept: "application/json, application/atom+xml, application/rss+xml, application/xml, text/xml" },
    signal: AbortSignal.timeout(25000)
  });
  if (!response.ok) throw new Error(source + " HTTP " + response.status);
  return response;
}

function add(item) {
  if (!item.title || !item.url) return;
  items.push({ ...item, summary: (item.summary || "").slice(0, 1400) });
}

async function fetchXmlFeed({ name, url, category, limit = 20, mapItem }) {
  const response = await get(url, name);
  const xml = await response.text();
  const entries = xml.match(/<(?:item|entry)\b[\s\S]*?<\/(?:item|entry)>/gi) || [];
  let added = 0;
  for (const entry of entries.slice(0, limit)) {
    const item = mapItem(entry);
    if (item?.title && item?.url) {
      add({ source: name, category, ...item });
      added++;
    }
  }
  sourceStatus.push({ source: name, status: "ok", received: entries.length, added });
}

async function fetchGdacs() {
  await fetchXmlFeed({
    name: "GDACS",
    url: "https://www.gdacs.org/xml/rss.xml",
    category: "Disaster alert",
    limit: 25,
    mapItem: (entry) => ({
      title: xmlField(entry, "title"),
      url: xmlField(entry, "link").replace(/^http:\/\//, "https://"),
      publishedAt: xmlField(entry, "pubDate"),
      summary: xmlField(entry, "description")
    })
  });
}

async function fetchWmoIranWarnings() {
  await fetchXmlFeed({
    name: "WMO SWIC · Iran Meteorological Organization",
    url: "https://cap-sources.s3.amazonaws.com/ir-irimo-en/rss.xml",
    category: "Official weather warning",
    limit: 20,
    mapItem: (entry) => ({
      title: xmlField(entry, "title") || xmlField(entry, "event"),
      url: xmlField(entry, "link") || xmlField(entry, "web"),
      publishedAt: xmlField(entry, "pubDate") || xmlField(entry, "sent"),
      summary: xmlField(entry, "description") || xmlField(entry, "headline")
    })
  });
}

async function fetchUsgs() {
  const url = "https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/4.5_day.geojson";
  const response = await get(url, "USGS Earthquake Hazards Program");
  const data = await response.json();
  for (const feature of (data.features || []).slice(0, 30)) {
    const p = feature.properties || {};
    add({
      title: p.title || ("Earthquake " + (p.mag ?? "")),
      url: p.url || "https://earthquake.usgs.gov/earthquakes/feed/",
      source: "USGS Earthquake Hazards Program",
      category: "Earthquake",
      publishedAt: p.time ? new Date(p.time).toISOString() : "",
      summary: [p.place, p.mag != null ? "Magnitude " + p.mag : "", p.status ? "Status: " + p.status : ""].filter(Boolean).join(" · ")
    });
  }
  sourceStatus.push({ source: "USGS Earthquake Hazards Program", status: "ok", received: (data.features || []).length, added: Math.min((data.features || []).length, 30) });
}

async function fetchNasaEonet() {
  const url = "https://eonet.gsfc.nasa.gov/api/v3/events?status=open&days=30&limit=50";
  const response = await get(url, "NASA EONET");
  const data = await response.json();
  for (const event of (data.events || []).slice(0, 50)) {
    const geometry = (event.geometry || []).slice(-1)[0];
    const sourceUrl = (event.sources || []).find((s) => s.url && /^https:\/\//i.test(s.url))?.url || event.link;
    add({
      title: event.title,
      url: sourceUrl,
      source: "NASA EONET",
      category: "Natural event",
      publishedAt: geometry?.date || "",
      summary: [event.description, (event.categories || []).map((c) => c.title).join(", ")].filter(Boolean).join(" · ")
    });
  }
  sourceStatus.push({ source: "NASA EONET", status: "ok", received: (data.events || []).length, added: Math.min((data.events || []).length, 50) });
}

async function fetchArxiv() {
  const query = encodeURIComponent("all:multi-hazard OR all:disaster OR all:flood OR all:earthquake OR all:landslide OR all:wildfire OR all:drought OR all:tsunami OR all:hydrology OR all:climate-risk OR all:remote-sensing OR all:early-warning OR all:resilience");
  const url = "https://export.arxiv.org/api/query?search_query=" + query + "&start=0&max_results=80&sortBy=submittedDate&sortOrder=descending";
  const response = await get(url, "arXiv");
  const xml = await response.text();
  const entries = xml.match(/<entry>[\s\S]*?<\/entry>/gi) || [];
  let added = 0;
  for (const entry of entries.slice(0, 80)) {
    const title = xmlField(entry, "title");
    const id = xmlField(entry, "id").replace(/^http:\/\//, "https://");
    const publishedAt = xmlField(entry, "published");
    const summary = xmlField(entry, "summary");
    const text = (title + " " + summary).toLowerCase();
    const directRelevance = /multi[- ]hazard|disaster|flood|earthquake|landslide|wildfire|forest fire|drought|cyclone|hurricane|typhoon|tsunami|volcan|heatwave|heat wave|storm surge|early warning|climate risk|climate adaptation|compound event|cascading hazard|risk reduction|geospatial|remote sensing|hydrolog|seismic|extreme precipitation|extreme rainfall|coastal erosion|water scarcity|climate resilience|urban resilience|infrastructure resilience|environmental risk/.test(text);
    if (title && id && directRelevance) {
      add({ title, url: id, source: "arXiv", category: "Research preprint", publishedAt, summary });
      added++;
    }
  }
  sourceStatus.push({ source: "arXiv", status: "ok", received: entries.length, added });
}

const sources = [
  ["GDACS", fetchGdacs],
  ["WMO SWIC · Iran Meteorological Organization", fetchWmoIranWarnings],
  ["USGS Earthquake Hazards Program", fetchUsgs],
  ["NASA EONET", fetchNasaEonet],
  ["arXiv", fetchArxiv]
];

await Promise.all(sources.map(async ([name, fn]) => {
  try { await fn(); }
  catch (error) {
    errors.push({ source: name, error: error.message });
    sourceStatus.push({ source: name, status: "error", error: error.message });
  }
}));

const ARXIV_RELEVANCE = /multi[- ]hazard|disaster|flood|earthquake|landslide|wildfire|forest fire|drought|cyclone|hurricane|typhoon|tsunami|volcan|heatwave|heat wave|storm surge|early warning|climate risk|climate adaptation|compound event|cascading hazard|risk reduction|geospatial|remote sensing|hydrolog|seismic|extreme precipitation|extreme rainfall|coastal erosion|water scarcity|climate resilience|urban resilience|infrastructure resilience|environmental risk/i;
const isRelevantArxiv = (item) => item.source !== "arXiv" || ARXIV_RELEVANCE.test((item.title || "") + " " + (item.summary || ""));
const filteredItems = items.filter(isRelevantArxiv);
const filteredArxivCount = items.filter((item) => item.source === "arXiv" && !isRelevantArxiv(item)).length;
const unique = [...new Map(filteredItems.map((item) => [item.url, item])).values()]
  .sort((a, b) => new Date(b.publishedAt || 0).getTime() - new Date(a.publishedAt || 0).getTime());

const arxivStatus = sourceStatus.find((source) => source.source === "arXiv");
if (arxivStatus) {
  arxivStatus.filteredOut = filteredArxivCount;
  arxivStatus.added = Math.max(0, arxivStatus.added - filteredArxivCount);
}
await mkdir("data", { recursive: true });
const previous = JSON.parse(await readFile("data/latest.json", "utf8").catch(() => "{}"));
const fallbackItems = previous.items || [];
const finalItems = (unique.length ? unique : fallbackItems).filter(isRelevantArxiv);
await writeFile("data/latest.json", JSON.stringify({
  generatedAt: now,
  itemCount: finalItems.length,
  items: finalItems,
  sources: sourceStatus,
  sourceErrors: errors,
  retainedPreviousItems: unique.length === 0 && finalItems.length > 0
}, null, 2) + "\n");
console.log("MHRP feed refresh:", unique.length, "new items;", finalItems.length, "published items;", errors.length, "source errors");
