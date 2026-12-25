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
      label();
    }
  });
})();
