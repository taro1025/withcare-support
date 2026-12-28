import assert from "node:assert/strict";
import fs from "node:fs";
import { execFileSync } from "node:child_process";
import test from "node:test";

execFileSync("bash", ["tools/build.sh"]);
const origin = "https://withcare-app.com";
const read = (file) => fs.readFileSync("dist/" + file, "utf8");
const urls = new Set([...read("sitemap.xml").matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]));

test("旧ドメインを公開物に残さず、サイトマップと正規URLをそろえる", () => {
  assert(read("robots.txt").includes("Sitemap: " + origin + "/sitemap.xml"));
  for (const file of fs.readdirSync("dist", { recursive: true })) {
    if (!/\.(html|js|css|xml|txt)$/.test(file)) continue;
    const text = read(file);
    assert(!text.includes("withcare.process-craft-ai.com"), file);
    if (!file.endsWith(".html")) continue;
    const canonical = origin + "/" + file.replace(/index\.html$/, "");
    assert(text.includes('rel="canonical" href="' + canonical + '"'), file);
    assert.equal(urls.has(canonical), !text.includes('content="noindex'), file);
  }
  for (const url of urls) {
    assert(url.startsWith(origin + "/"));
    assert(read(new URL(url).pathname.replace(/\/$/, "/index.html")).includes(url));
  }
});

test("アプリが開く4言語のページと、記事からの導線を残す", () => {
  for (const lang of ["", "en/", "de/", "fr/"]) {
    for (const name of ["privacy", "terms", "support", "community"]) {
      assert(urls.has(origin + "/" + lang + name + ".html"));
    }
  }
  const article = read("articles/girlfriend-cycle-how-to-ask.html");
  assert(article.includes('data-placement="article_top"'));
  assert(article.includes("store_click"));
  for (const file of ["tools", ".git", ".env.local", "README.md"]) assert(!fs.existsSync("dist/" + file));
});
