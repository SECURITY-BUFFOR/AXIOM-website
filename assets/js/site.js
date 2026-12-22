// Screens: one at a time, picked by click or arrow keys. Without this script they are all listed.
const tabs = [...document.querySelectorAll('[role="tab"]')];

function show(tab) {
  for (const other of tabs) {
    const on = other === tab;
    other.setAttribute("aria-selected", on);
    other.tabIndex = on ? 0 : -1;
    document.getElementById(other.getAttribute("aria-controls")).classList.toggle("is-on", on);
  }
}
for (const tab of tabs) {
  tab.addEventListener("click", () => show(tab));
  tab.addEventListener("keydown", (event) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = tabs[(tabs.indexOf(tab) + step + tabs.length) % tabs.length];
    show(next);
    next.focus();
  });
}

// Full-size pictures open over the page. On narrow screens the link opens the image itself,
// because there the browser's own zoom is more use than a small window.
const viewer = document.querySelector(".viewer");
document.addEventListener("click", (event) => {
  const link = event.target.closest("[data-view]");
  if (link && innerWidth >= 900 && !event.ctrlKey && !event.metaKey && !event.shiftKey) {
    event.preventDefault();
    const { alt } = link.querySelector("img");
    viewer.querySelector("p").textContent = alt;
    viewer.querySelector("img").src = link.href;
    viewer.querySelector("img").alt = alt;
    viewer.showModal();
  } else if (event.target === viewer) {
    viewer.close(); // a click on the backdrop
  }
});
