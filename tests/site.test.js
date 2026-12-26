// Checks the built site. Run: hugo --gc --minify && node --test tests/
const { test } = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..", "public");
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");
const docs = fs.readdirSync(path.join(root, "docs"), { recursive: true }).filter((p) => p.endsWith("index.html")).map((p) => `docs/${p}`);
const pages = ["index.html", "404.html", ...docs];

test("every internal link, anchor and asset exists", () => {
  for (const p of pages) {
    const html = read(p);
    const urls = [...html.matchAll(/\s(?:href|src)=(?:"([^"]+)"|([^"'\s>]+))/g)].map((m) => m[1] || m[2]);
    const set = [...html.matchAll(/srcset="([^"]+)"/g)].flatMap((m) => m[1].split(",").map((s) => s.trim().split(" ")[0]));
    for (const raw of [...urls, ...set]) {
      const url = raw.replace("https://axiom.securitybuffor.com", "");
      if (!/^[/#]/.test(url)) continue;
      const [file, hash] = url.startsWith("#") ? [`/${p}`, url.slice(1)] : url.split("#");
      const target = file.endsWith("/") ? `${file}index.html` : file;
      assert.ok(fs.existsSync(path.join(root, target)), `${p} links to missing ${raw}`);
      if (hash) assert.match(read(target), new RegExp(`id="?${hash}["\\s>]`), `${p}: no #${hash}`);
    }
  }
});

test("every screenshot is on the page with a tab, a description and a caption", () => {
  const html = read("index.html");
  const shots = fs.readdirSync(path.join(__dirname, "../assets/images/screens")).length;
  assert.equal((html.match(/role="?tab"?[\s>]/g) || []).length, shots);
  assert.equal((html.match(/<figcaption>[^<]+/g) || []).length, shots);
  assert.doesNotMatch(html, /alt=(""|\s|>)[^>]*srcset|srcset[^>]*alt=(""|\s|>)/);
});

test("links back to securitybuffor.com and to the source", () => {
  assert.match(read("index.html"), /href="?https:\/\/securitybuffor\.com\/"?/);
  assert.match(read("index.html"), /href="?https:\/\/github\.com\/SECURITY-BUFFOR\/AXIOM"?[\s>]/);
});

test("each page has one h1, a title and a description, and loads nothing from other sites", () => {
  for (const p of pages) {
    const html = read(p);
    assert.equal((html.match(/<h1[\s>]/g) || []).length, 1, p);
    assert.match(html, /<title>[^<]+<\/title>/);
    assert.match(html, /<meta name="?description"? content=/);
    assert.doesNotMatch(html, /<(script|img)[^>]+src="?https?:/);
  }
});

test("files needed by hosting exist", () => {
  for (const p of ["CNAME", "favicon.svg", "robots.txt", "sitemap.xml", "images/sharing.png", "fonts/CREDITS.txt"])
    assert.ok(fs.existsSync(path.join(root, p)), p);
});

test("the documentation is the last entry of the menu", () => {
  const menu = read("index.html").match(/<nav aria-label="?Main"?>.*?<\/nav>/s)[0];
  assert.match([...menu.matchAll(/<a [^>]+>/g)].at(-1)[0], /href="?\/docs\/"?[\s>]/);
});

test("the menu of the documentation leads to every page, and the search knows every page", () => {
  assert.ok(docs.length > 20);
  const nav = read("docs/index.html").match(/<ul id="?docs-pages"?>.*?<\/nav>/s)[0];
  const linked = [...nav.matchAll(/href="?([^"\s>]+)/g)].map((m) => m[1]).sort();
  const built = docs.map((p) => `/${p.replace(/index\.html$/, "")}`).sort();
  assert.deepEqual(linked, built);
  const index = JSON.parse(read(read("docs/index.html").match(/data-index="?([^"\s>]+)/)[1]));
  assert.deepEqual(index.map((e) => e.url).sort(), built);
  for (const e of index) for (const h of e.heads) assert.ok(read(`${e.url}index.html`).includes(h.id), `${e.url}#${h.id}`);
});

test("no page of the documentation has leftovers of Markdown or of a removed file", () => {
  for (const p of docs) {
    const text = read(p).replace(/<(pre|code)[\s>].*?<\/\1>/gs, "").replace(/<[^>]+>/g, " ");
    assert.equal((read(p).match(/<pre[\s>]/g) || []).length, (read(p).match(/class="?docs-code[\s">]/g) || []).length, `${p}: code without its frame`);
    assert.doesNotMatch(read(p), /<a href="?\/docs\/[^>]+>(<code>)?[\w-]+\.md/, `${p}: a file as the text of a link`);
    assert.doesNotMatch(text, /\]\(|\*\*\w|raw HTML omitted|\[!\w+\]|docs\/[\w-]+\.md/, p);
  }
});
