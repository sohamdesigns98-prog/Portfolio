/* =========================================================
   Soham Mundhe — portfolio interactions
   1. Theme toggle   2. One-time loader   3. Custom cursor
   4. Fade-up on scroll   5. p5.js dot-grid background
   ========================================================= */
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Storage may be disabled in private or restricted browser sessions.
   The design still works; preferences simply do not persist. */
const preferences = {
  get(key) { try { return localStorage.getItem(key); } catch { return null; } },
  set(key, value) { try { localStorage.setItem(key, value); } catch { /* Use this visit's settings. */ } }
};

/* ---- 1. Theme toggle (saved in localStorage) ---- */
const root = document.documentElement;
if (preferences.get("theme") === "dark") root.classList.add("dark");
document.querySelectorAll(".theme-toggle").forEach(btn => {
  btn.setAttribute("aria-pressed", String(root.classList.contains("dark")));
  btn.addEventListener("click", () => {
    root.classList.toggle("dark");
    btn.setAttribute("aria-pressed", String(root.classList.contains("dark")));
    preferences.set("theme", root.classList.contains("dark") ? "dark" : "light");
  });
});

/* ---- 2. Loader: only on the very first visit ---- */
const loader = document.querySelector(".loader");
if (loader) {
  if (preferences.get("seenLoader") || reduceMotion) {
    loader.remove();
  } else {
    preferences.set("seenLoader", "1");
    document.body.style.setProperty("--start", "2s"); // delay hero reveal until loader ends
    setTimeout(() => loader.classList.add("done"), 2000);
    setTimeout(() => loader.remove(), 2700);
  }
}

/* ---- 3. Custom cursor with lag (skipped on touch) ---- */
const isTouch = matchMedia("(hover: none), (pointer: coarse)").matches;
if (!isTouch && !reduceMotion) {
  document.body.classList.add("has-custom-cursor");
  const dot = document.createElement("div");
  dot.className = "cursor";
  dot.setAttribute("aria-hidden", "true");
  document.body.appendChild(dot);
  let mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my;
  addEventListener("mousemove", e => { mx = e.clientX; my = e.clientY; });
  const LAG = 0.15; // lower = more lag
  (function loop() {
    cx += (mx - cx) * LAG; cy += (my - cy) * LAG;
    dot.style.transform = `translate(${cx}px, ${cy}px)`;
    requestAnimationFrame(loop);
  })();
  // grow over links and buttons
  document.querySelectorAll("a, button").forEach(el => {
    el.addEventListener("mouseenter", () => dot.classList.add("big"));
    el.addEventListener("mouseleave", () => dot.classList.remove("big"));
  });
}

/* ---- 4. Fade-up with IntersectionObserver ---- */
// A low threshold also reveals diagrams taller than the viewport.
if ("IntersectionObserver" in window && !reduceMotion) {
  root.classList.add("motion-ready");
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.01 });
  document.querySelectorAll(".fade").forEach(element => io.observe(element));
}

/* ---- 5. p5.js background: dot grid reacting to the mouse ---- */
// p5 is optional: a blocked CDN must not break the rest of the page.
if (typeof window.p5 === "function") new p5(p => {
  const GAP = 28;      // distance between dots
  const RADIUS = 160;  // how far the mouse influence reaches
  p.setup = () => {
    const c = p.createCanvas(p.windowWidth, p.windowHeight);
    c.id("bg");
    p.noStroke();
    if (reduceMotion) p.frameRate(1);
  };
  p.windowResized = () => p.resizeCanvas(p.windowWidth, p.windowHeight);
  p.draw = () => {
    p.clear();
    const styles = getComputedStyle(root);
    const text = p.color(styles.getPropertyValue("--text").trim());
    const accent = p.color(styles.getPropertyValue("--accent").trim());
    for (let x = GAP / 2; x < p.width; x += GAP) {
      for (let y = GAP / 2; y < p.height; y += GAP) {
        const d = p.dist(x, y, p.mouseX, p.mouseY);
        const t = p.constrain(1 - d / RADIUS, 0, 1); // 1 near mouse, 0 far away
        const col = p.lerpColor(text, accent, t);
        col.setAlpha(40 + t * 200);
        p.fill(col);
        p.circle(x, y, 1.5 + t * 5);
      }
    }
  };
});
