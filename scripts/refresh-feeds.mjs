import { writeFile, mkdir } from "node:fs/promises";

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
  for (const entry of entries.slice(0, 12)) {
    const field = (tag) => {
      const match = entry.match(new RegExp("<" + tag + "[^>]*>([\\s\\S]*?)<\/" + tag + ">", "i"));
      return match ? decodeXml(match[1]) : "";
    };
    const title = field("title");
    const link = field("link");
    if (title && link) items.push({ title, url: link, source: "GDACS", category: "Disaster alert", publishedAt: field("pubDate"), summary: field("description") });
  }
}

async function fetchArxiv() {
  const url = "https://export.arxiv.org/api/query?search_query=all:multi-hazard%20OR%20all:disaster%20risk%20OR%20all:resilience&start=0&max_results=12&sortBy=submittedDate&sortOrder=descending";
  const response = await fetch(url, { headers: { "user-agent": "MHRP-Research-Portal/1.0 contact: public-research-index" } });
  if (!response.ok) throw new Error("arXiv API HTTP " + response.status);
  const xml = await response.text();
  const entries = xml.match(/<entry>[\s\S]*?<\/entry>/gi) || [];
  for (const entry of entries.slice(0, 12)) {
    const field = (tag) => {
      const match = entry.match(new RegExp("<" + tag + "[^>]*>([\\s\\S]*?)<\/" + tag + ">", "i"));
      return match ? decodeXml(match[1]) : "";
    };
    const title = field("title");
    const id = field("id");
    if (title && id) items.push({ title, url: id, source: "arXiv", category: "Research preprint", publishedAt: field("published"), summary: field("summary") });
  }
}

await Promise.allSettled([
  fetchGdacs().catch((e) => errors.push({ source: "GDACS", error: e.message })),
  fetchArxiv().catch((e) => errors.push({ source: "arXiv", error: e.message }))
]);

const unique = [...new Map(items.map((item) => [item.url, item])).values()];
await mkdir("data", { recursive: true });
await writeFile("data/latest.json", JSON.stringify({ generatedAt: now, itemCount: unique.length, items: unique, sourceErrors: errors }, null, 2) + "\n");
console.log("MHRP feed refresh:", unique.length, "items;", errors.length, "source errors");
if (unique.length === 0) process.exitCode = 1;
