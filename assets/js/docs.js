// The menu on small screens.
const opener = document.querySelector(".docs-open");
opener.addEventListener("click", () => opener.setAttribute("aria-expanded", opener.getAttribute("aria-expanded") !== "true"));
const list = document.getElementById("docs-pages"), here = list.querySelector("[aria-current]");
if (here && here.offsetTop > list.clientHeight) list.scrollTop = here.offsetTop - list.clientHeight / 2;

// A button that copies the code.
for (const block of document.querySelectorAll(".docs-code")) {
  const button = Object.assign(document.createElement("button"), { type: "button", className: "docs-copy", textContent: "Copy" });
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(block.querySelector("code").textContent.replace(/\n$/, ""));
      button.textContent = "Copied";
    } catch {
      button.textContent = "Not copied";
    }
    setTimeout(() => (button.textContent = "Copy"), 1500);
  });
  block.append(button);
}

// Marks in the contents which section is being read.
const links = new Map([...document.querySelectorAll(".docs-toc a")].map((a) => [decodeURIComponent(a.hash.slice(1)), a]));
const heads = [...links.keys()].map((id) => document.getElementById(id)).filter(Boolean);
if (heads.length) {
  const mark = () => {
    const end = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
    const now = end ? heads.at(-1) : heads.findLast((h) => h.getBoundingClientRect().top < 120);
    for (const [id, a] of links) a.classList.toggle("is-here", id === now?.id);
  };
  addEventListener("scroll", mark, { passive: true });
  mark();
}

// Search. The index is loaded when somebody begins to type.
const box = document.querySelector(".docs-search"), input = box.querySelector("input"), found = document.getElementById("docs-found"), status = box.querySelector('[role="status"]');
let index;
const load = () => (index ??= fetch(box.dataset.index).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }).catch((e) => { index = undefined; throw e; }));
input.addEventListener("focus", () => load().catch(() => {}));

const count = (text, word) => text.split(word).length - 1;
function search(pages, query) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean), hits = [];
  for (const page of pages) {
    const title = page.title.toLowerCase(), text = page.text.toLowerCase();
    if (!words.every((w) => title.includes(w) || text.includes(w))) continue;
    // The heading that has most of the words is where the link leads.
    const [head, inHead] = page.heads.reduce((best, h) => {
      const n = words.filter((w) => h.text.toLowerCase().includes(w)).length;
      return n > best[1] ? [h, n] : best;
    }, [null, 0]);
    const inTitle = words.filter((w) => title.includes(w)).length;
    const score = inTitle * 40 + inHead * 20 + words.reduce((sum, w) => sum + Math.min(count(text, w), 8), 0);
    const at = Math.max(0, Math.min(...words.map((w) => text.indexOf(w)).filter((n) => n >= 0), text.length) - 30);
    hits.push({ page, head, score, snippet: (at ? "…" : "") + page.text.slice(at, at + 160) });
  }
  return { words, hits: hits.sort((a, b) => b.score - a.score).slice(0, 12) };
}
/** Text with the words marked. Nothing of it is read as HTML. */
function marked(tag, text, words) {
  const node = document.createElement(tag), low = text.toLowerCase();
  for (let at = 0; at < text.length; ) {
    const [next, word] = words.map((w) => [low.indexOf(w, at), w]).filter(([n]) => n >= 0).sort((a, b) => a[0] - b[0] || b[1].length - a[1].length)[0] ?? [text.length, ""];
    node.append(text.slice(at, next));
    if (word) node.append(Object.assign(document.createElement("mark"), { textContent: text.slice(next, next + word.length) }));
    at = next + (word.length || 1);
  }
  return node;
}
let picked = -1;
function pick(n) {
  const all = [...found.querySelectorAll("a")];
  picked = all.length ? (n + all.length) % all.length : -1;
  all.forEach((a, i) => a.setAttribute("aria-selected", i === picked));
  if (all[picked]) { input.setAttribute("aria-activedescendant", all[picked].id); all[picked].scrollIntoView({ block: "nearest" }); }
  else input.removeAttribute("aria-activedescendant");
}
function close() {
  found.hidden = true;
  input.setAttribute("aria-expanded", "false");
  input.removeAttribute("aria-activedescendant");
}
async function show() {
  const query = input.value.trim();
  if (!query) return close();
  let result;
  try { result = search(await load(), query); } catch { result = null; }
  if (input.value.trim() !== query) return;
  const text = !result ? "The search does not work right now." : result.hits.length ? "" : "Nothing found.";
  found.replaceChildren(...(text ? [Object.assign(document.createElement("p"), { textContent: text })] : result.hits.map(({ page, head, snippet }, i) => {
    const a = Object.assign(document.createElement("a"), { id: `docs-hit-${i}`, href: page.url + (head ? `#${head.id}` : "") });
    a.setAttribute("role", "option");
    a.append(marked("b", [page.group, page.title, head?.text].filter(Boolean).join(" / "), result.words), marked("span", snippet, result.words));
    return a;
  })));
  status.textContent = text || `${result.hits.length} results`;
  found.hidden = false;
  input.setAttribute("aria-expanded", "true");
  pick(0);
}
input.addEventListener("input", show);
input.addEventListener("focus", () => input.value && show());
input.addEventListener("keydown", (event) => {
  if (event.key === "Escape") { close(); input.value = ""; }
  else if (found.hidden) return;
  else if (event.key === "ArrowDown" || event.key === "ArrowUp") { event.preventDefault(); pick(picked + (event.key === "ArrowDown" ? 1 : -1)); }
  else if (event.key === "Enter") found.querySelectorAll("a")[picked]?.click();
});
found.addEventListener("click", (event) => event.target.closest("a") && close());
document.addEventListener("click", (event) => box.contains(event.target) || close());
box.addEventListener("focusout", (event) => box.contains(event.relatedTarget) || event.relatedTarget === null || close());
addEventListener("keydown", (event) => {
  const typing = event.target.closest?.("input, textarea, select, [contenteditable]");
  if ((event.key === "/" && !typing && !event.ctrlKey && !event.metaKey) || (event.key === "k" && (event.ctrlKey || event.metaKey))) { event.preventDefault(); input.focus(); input.select(); }
});
