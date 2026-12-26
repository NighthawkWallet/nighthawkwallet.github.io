// Scroll effects, for looks only. The plane flies over the city while the page scrolls, and the phone
// beside the steps shows the screen for the step being read. Without JavaScript, or with reduced
// motion, nothing moves and every step has its own picture.
//
// This file only measures. It sets two numbers on each scene, and main.css turns them into movement:
//   --p  how far the scene has scrolled, from 0 to 1
//   --y  the same in pixels
(() => {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const scenes = [...document.querySelectorAll("[data-flight]")];
  const steps = [...document.querySelectorAll("[data-step]")];
  const screens = [...document.querySelectorAll(".stage .shot")];
  const clamp = (n) => Math.min(1, Math.max(0, n));
  let queued = false;

  function draw() {
    queued = false;
    const view = innerHeight;
    const boxes = scenes.map((el) => el.getBoundingClientRect());
    scenes.forEach((el, i) => {
      const box = boxes[i];
      if (box.bottom < -200 || box.top > view + 200) return;
      // "out": leaves over the top of the window. "in": comes up from the bottom.
      const y = el.dataset.flight === "out" ? Math.max(0, -box.top) : Math.max(0, view - box.top);
      const p = el.dataset.flight === "out" ? clamp(y / box.height) : clamp(y / (box.height + view * 0.25));
      el.style.setProperty("--p", p.toFixed(4));
      el.style.setProperty("--y", `${y.toFixed(1)}px`);
    });
  }

  function queue() {
    if (queued || reduced.matches) return;
    queued = true;
    requestAnimationFrame(draw);
  }

  function show(index) {
    steps.forEach((el, i) => el.classList.toggle("is-current", i === index));
    screens.forEach((el, i) => el.classList.toggle("is-active", i === index));
  }

  // The current step is the one crossing the middle of the window.
  const middle = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) if (entry.isIntersecting) show(steps.indexOf(entry.target));
    },
    { rootMargin: "-50% 0px -50% 0px" },
  );

  function start() {
    document.documentElement.classList.toggle("moving", !reduced.matches);
    if (reduced.matches) scenes.forEach((el) => el.removeAttribute("style"));
    else draw();
  }

  if (steps.length) show(0);
  steps.forEach((el) => middle.observe(el));
  addEventListener("scroll", queue, { passive: true });
  addEventListener("resize", queue);
  reduced.addEventListener("change", start);
  start();
})();
