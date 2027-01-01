// Checks the built site. Run: hugo --gc --minify && node --test tests/
const { test } = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");
const zlib = require("node:zlib");

const root = path.join(__dirname, "..", "public");
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");
const docs = fs.readdirSync(path.join(root, "docs"), { recursive: true }).filter((p) => p.endsWith("index.html")).map((p) => `docs/${p}`);
const pages = ["index.html", "404.html", "designs/index.html", ...docs];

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

test("every design can be seen, opened as a PDF and downloaded as an archive that AXIOM imports", () => {
  const sections = read("designs/index.html").match(/<section[\s>].*?<\/section>/gs).filter((html) => html.includes(".tar.gz"));
  assert.equal(sections.length, 3);
  for (const html of sections) {
    assert.match(html, /<img [^>]*alt="[^"]+"/);
    assert.equal(read(html.match(/href="?([^"\s>]+\.pdf)/)[1]).slice(0, 5), "%PDF-");
    const tar = zlib.gunzipSync(fs.readFileSync(path.join(root, html.match(/href="?([^"\s>]+\.tar\.gz)/)[1])));
    assert.match(tar.toString("utf8", 0, 100), /^[\w-]+\.json\0/);
    assert.equal(JSON.parse(tar.subarray(512, 512 + parseInt(tar.toString("utf8", 124, 135), 8))).format, "projecttypes/v2");
  }
});

test("the demo plugin is a download that can be unpacked in the folder plugins", () => {
  const url = read("docs/plugins/demo/index.html").match(/href="?([^"\s>]+\.zip)/)[1];
  const zip = fs.readFileSync(path.join(root, url)).toString("latin1");
  assert.ok(zip.startsWith("PK"));
  for (const name of ["plugin.toml", "backend/plugin.wasm", "backend/src/lib.rs", "static/index.html"]) assert.ok(zip.includes(`demoplugin/${name}`), name);
});

test("the menu marks the page that is open", () => {
  for (const [p, url] of [["designs/index.html", "/designs/"], ["docs/index.html", "/docs/"]]) {
    const marked = read(p).match(/<nav aria-label="?Main"?>.*?<\/nav>/s)[0].match(/<a [^>]*aria-current[^>]*>/g);
    assert.equal(marked.length, 1);
    assert.match(marked[0], new RegExp(`href="?${url}["\\s]`));
  }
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
