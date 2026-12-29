// Tells Bing and the other IndexNow search engines about our pages.
// Run it after new guides go live: node scripts/indexnow.mjs [path ...]
// With no paths it sends every page in the live sitemap. The key is public by design:
// the file in /public shows we own the site.
import { readdirSync } from "node:fs";

const SITE = "https://copperbaytech.com";
const key = readdirSync(new URL("../public", import.meta.url)).find((f) => /^[0-9a-f]{32}\.txt$/.test(f))?.slice(0, -4);
if (!key) throw new Error("No IndexNow key file in /public");

const paths = process.argv.slice(2);
const urlList = paths.length
  ? paths.map((p) => new URL(p, SITE).href)
  : [...(await (await fetch(`${SITE}/sitemap.xml`)).text()).matchAll(/<loc>([^<]+)/g)].map((m) => m[1]);

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "content-type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: new URL(SITE).host, key, urlList }),
});
console.log(`${urlList.length} pages sent, answer ${res.status}`);
if (!res.ok) process.exit(1);
