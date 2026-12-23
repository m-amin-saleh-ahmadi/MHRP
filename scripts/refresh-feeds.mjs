import { writeFile, mkdir, readFile } from "node:fs/promises";

const now = new Date().toISOString();
const items = [];
const errors = [];

function decodeXml(value = "") {
  return value.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ").trim();
}

async function fetchGdacs() {
  const url = "https://www.gdacs.org/xml/rss.xml";
  const response = await fetch(url, { headers: { "user-agent": "MHRP-Research-Portal/1.0" } });
  if (!response.ok) throw new Error("GDACS RSS HTTP " + response.status);
  const xml = await response.text();
  const entries = xml.match(/<item[\s\S]*?<\/item>/gi) || [];
  for (const entry of entries.slice(0, 20)) {
    const field = (tag) => {
      const match = entry.match(new RegExp("<" + tag + "[^>]*>([\\s\\S]*?)</" + tag + ">", "i"));
      return match ? decodeXml(match[1]) : "";
    };
    const title = field("title");
    const link = field("link").replace(/^http:\/\//, "https://");
    if (title && link) items.push({ title, url: link, source: "GDACS", category: "Disaster alert", publishedAt: field("pubDate"), summary: field("description") });
  }
}

async function fetchArxiv() {
  const url = "https://export.arxiv.org/api/query?search_query=all:multi-hazard%20OR%20all:disaster%20OR%20all:flood%20OR%20all:earthquake%20OR%20all:landslide%20OR%20all:wildfire%20OR%20all:drought%20OR%20all:tsunami%20OR%20all:hydrology%20OR%20all:climate-risk%20OR%20all:remote-sensing&start=0&max_results=80&sortBy=submittedDate&sortOrder=descending";
  const response = await fetch(url, { headers: { "user-agent": "MHRP-Research-Portal/1.0 contact: public-research-index" } });
  if (!response.ok) throw new Error("arXiv API HTTP " + response.status);
  const xml = await response.text();
  const entries = xml.match(/<entry>[\s\S]*?<\/entry>/gi) || [];
  for (const entry of entries.slice(0, 80)) {
    const field = (tag) => {
      const match = entry.match(new RegExp("<" + tag + "[^>]*>([\\s\\S]*?)</" + tag + ">", "i"));
      return match ? decodeXml(match[1]) : "";
    };
    const title = field("title");
    const id = field("id").replace(/^http:\/\//, "https://");
    const publishedAt = field("published");
    const summary = field("summary");
    const text = (title + " " + summary).toLowerCase();
    const directRelevance = /multi[- ]hazard|disaster|flood|earthquake|landslide|wildfire|forest fire|drought|cyclone|hurricane|typhoon|tsunami|volcan|heatwave|heat wave|storm surge|early warning|climate risk|climate adaptation|compound event|cascading hazard|risk reduction|geospatial|remote sensing|hydrolog|seismic|extreme precipitation|extreme rainfall|coastal erosion|water scarcity|climate resilience|urban resilience|infrastructure resilience|environmental risk/.test(text);
    if (title && id && directRelevance) items.push({ title, url: id, source: "arXiv", category: "Research preprint", publishedAt, summary });
  }
}

await Promise.allSettled([
  fetchGdacs().catch((e) => errors.push({ source: "GDACS", error: e.message })),
  fetchArxiv().catch((e) => errors.push({ source: "arXiv", error: e.message }))
]);

const unique = [...new Map(items.map((item) => [item.url, item])).values()]
  .sort((a, b) => new Date(b.publishedAt || 0).getTime() - new Date(a.publishedAt || 0).getTime());
await mkdir("data", { recursive: true });
const previous = JSON.parse(await readFile("data/latest.json", "utf8").catch(() => "{}"));
const finalItems = unique.length ? unique : (previous.items || []);
await writeFile("data/latest.json", JSON.stringify({
  generatedAt: now,
  itemCount: finalItems.length,
  items: finalItems,
  sourceErrors: errors,
  retainedPreviousItems: unique.length === 0 && finalItems.length > 0
}, null, 2) + "\n");
console.log("MHRP feed refresh:", unique.length, "new items;", finalItems.length, "published items;", errors.length, "source errors");
