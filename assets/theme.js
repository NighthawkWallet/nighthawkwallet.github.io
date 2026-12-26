// Light or dark. The page follows the system until the visitor presses the switch; the choice is kept
// in this browser only. Loaded before the styles so that the page never flashes in the wrong colors.
(() => {
  const root = document.documentElement;
  const system = matchMedia("(prefers-color-scheme: light)");
  const KEY = "theme";
  let saved = null;
  try { saved = localStorage.getItem(KEY); } catch {}
  if (saved === "light" || saved === "dark") root.dataset.theme = saved;

  const current = () => root.dataset.theme || (system.matches ? "light" : "dark");

  document.addEventListener("DOMContentLoaded", () => {
    for (const button of document.querySelectorAll("[data-theme-switch]")) {
      const label = () => {
        const next = current() === "light" ? "Dark" : "Light";
        button.querySelector("span").textContent = next;
        button.setAttribute("aria-label", `Switch to the ${next.toLowerCase()} theme`);
      };
      button.hidden = false;
      button.addEventListener("click", () => {
        const next = current() === "light" ? "dark" : "light";
        const same = next === (system.matches ? "light" : "dark");
        // Back on the system's own theme: forget the choice and follow the system again.
        if (same) delete root.dataset.theme; else root.dataset.theme = next;
        try { same ? localStorage.removeItem(KEY) : localStorage.setItem(KEY, next); } catch {}
        label();
      });
      system.addEventListener("change", label);
      button.addEventListener("pointerenter", keep);
      button.addEventListener("focus", keep);
      label();
    }
    setTimeout(keep, 15000);
    addEventListener("online", keep);
  });

  // Each theme has its own drawings and app screens, and the browser asks for them only when they're
  // needed. If the theme changes on a page that has been open for a while, as when a laptop wakes up in
  // the morning, the connection may not be back yet and every drawing would be missing. So keep both
  // sets: once the page has been open for a moment, or as soon as someone reaches for the switch.
  // Textures are left out, because nothing is missing without them.
  const kept = new Map();
  function load(file) {
    if (kept.has(file)) return;
    const image = new Image();
    image.onerror = () => kept.delete(file); // no connection: the next call tries again
    image.src = file;
    kept.set(file, image);
  }
  function keep() {
    for (const { src } of document.querySelectorAll(".steps .shot img")) load(src);
    for (const el of document.querySelectorAll(".stars, .city, .plane, .trail, .mark, .ic, .big, .card, .honest, .prod > h2, .plat, .doc h2")) {
      const { backgroundImage, borderImageSource } = getComputedStyle(el);
      for (const [, name, ink, rest] of `${backgroundImage} ${borderImageSource}`.matchAll(/url\("([^"]+)-(chalk|pencil)([^"]*)"\)/g)) {
        load(`${name}-${ink}${rest}`);
        load(`${name}-${ink === "chalk" ? "pencil" : "chalk"}${rest}`);
      }
    }
  }
})();
