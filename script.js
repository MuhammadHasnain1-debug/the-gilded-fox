clearTimeout(window.__revealFallback);
const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// sticky nav shade
const nav = document.getElementById("nav");
const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 40);

// mobile menu
const burger = document.getElementById("burger");
const menu = document.getElementById("menu");
const toggleMenu = (open) => {
  const next = typeof open === "boolean" ? open : !menu.classList.contains("open");
  menu.classList.toggle("open", next);
  burger.classList.toggle("open", next);
  burger.setAttribute("aria-expanded", String(next));
};
burger.addEventListener("click", () => toggleMenu());
menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => toggleMenu(false)));

// count-up (final value guaranteed even if rAF never runs)
const runCount = (el) => {
  const target = parseInt(el.dataset.count, 10);
  const suffix = el.dataset.suffix || "";
  if (Number.isNaN(target)) return;
  el.textContent = target + suffix;
  if (prefersReduced) return;
  const from = target > 1900 ? 1900 : 0;
  const duration = 1400;
  const start = performance.now();
  const tick = (now) => {
    const p = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(from + (target - from) * eased) + (p === 1 ? suffix : "");
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};

// reveal-on-scroll — manual so it never depends on a compositor/observer
let reveals = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
const counters = Array.prototype.slice.call(document.querySelectorAll(".num[data-count]"));
let counted = false;
const sweep = () => {
  const vh = window.innerHeight;
  reveals = reveals.filter((el) => {
    if (el.getBoundingClientRect().top < vh * 0.86) {
      el.classList.add("in");
      return false;
    }
    return true;
  });
  if (!counted) {
    const stats = document.querySelector(".stats");
    if (stats && stats.getBoundingClientRect().top < vh * 0.85) {
      counted = true;
      counters.forEach(runCount);
    }
  }
};

const onFrame = () => { onScroll(); sweep(); };
onFrame();
window.addEventListener("scroll", onFrame, { passive: true });
window.addEventListener("resize", sweep);
window.addEventListener("load", sweep);

// reservation form (demo only)
const form = document.getElementById("resForm");
const msg = document.getElementById("formMsg");
const dateInput = document.getElementById("rdate");
if (dateInput) dateInput.min = new Date().toISOString().split("T")[0];

form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!form.checkValidity()) {
    msg.textContent = "A name, date, time and party, if you please.";
    msg.classList.add("show");
    return;
  }
  const name = document.getElementById("rname").value.trim().split(" ")[0];
  msg.textContent = `Consider it done${name ? ", " + name : ""} — knock twice at the door.`;
  msg.classList.add("show");
  form.reset();
});
