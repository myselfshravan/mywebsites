// Fails if any external link in index.html is dead (network error or HTTP >= 400).
import { readFile } from "node:fs/promises";

const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
const links = [...html.matchAll(/<a\s[^>]*href="(https?:\/\/[^"]+)"/g)].map((m) => m[1]);

const check = async (url) => {
  try {
    const res = await fetch(url, {
      redirect: "follow",
      signal: AbortSignal.timeout(15000),
      headers: { "user-agent": "mywebsites-link-check" },
    });
    return { url, ok: res.status < 400, status: res.status };
  } catch (err) {
    return { url, ok: false, status: err.cause?.code ?? err.name };
  }
};

const results = await Promise.all(links.map(check));
for (const r of results) console.log(`${r.ok ? "ok  " : "DEAD"} ${r.status}  ${r.url}`);

const dead = results.filter((r) => !r.ok);
if (links.length === 0) {
  console.error("No links found in index.html");
  process.exit(1);
}
if (dead.length) {
  console.error(`\n${dead.length} dead link(s)`);
  process.exit(1);
}
console.log(`\nAll ${links.length} links are live.`);
