clearTimeout(window.__safety);
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
document.body.classList.add("reveal-ready");

// preloader — hide on load, with a hard fallback
const preloader = document.getElementById("preloader");
const hidePreloader = () => preloader && preloader.classList.add("hide");
window.addEventListener("load", hidePreloader);
setTimeout(hidePreloader, 1800);

// nav
const nav = document.getElementById("nav");

// mobile menu
const burger = document.getElementById("burger");
const overlay = document.getElementById("overlayMenu");
const setMenu = (open) => {
  overlay.classList.toggle("open", open);
  burger.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", String(open));
  document.body.style.overflow = open ? "hidden" : "";
};
burger.addEventListener("click", () => setMenu(!overlay.classList.contains("open")));
overlay.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

// count-up stats
const runCount = (el) => {
  const target = parseInt(el.dataset.count, 10);
  const suffix = el.dataset.suffix || "";
  if (Number.isNaN(target)) return;
  el.textContent = target + suffix;
  if (reduce) return;
  const from = target > 1900 ? 1900 : 0;
  const start = performance.now();
  const tick = (now) => {
    const p = Math.min((now - start) / 1500, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(from + (target - from) * eased) + (p === 1 ? suffix : "");
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};

// reveal + parallax + nav shade, all in one rAF-throttled scroll pass
let reveals = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));
const parallax = Array.prototype.slice.call(document.querySelectorAll("[data-parallax]"));
const counters = Array.prototype.slice.call(document.querySelectorAll(".num[data-count]"));
let counted = false;
const CLAMP = 40;

const frame = () => {
  const vh = window.innerHeight;
  nav.classList.toggle("scrolled", window.scrollY > 40);

  reveals = reveals.filter((el) => {
    if (el.getBoundingClientRect().top < vh * 0.88) { el.classList.add("in"); return false; }
    return true;
  });

  if (!counted) {
    const stats = document.querySelector(".stats");
    if (stats && stats.getBoundingClientRect().top < vh * 0.85) { counted = true; counters.forEach(runCount); }
  }

  if (!reduce) {
    for (const el of parallax) {
      const r = el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) continue;
      const speed = parseFloat(el.dataset.parallax) || 0.1;
      let shift = -((r.top + r.height / 2) - vh / 2) * speed;
      shift = Math.max(-CLAMP, Math.min(CLAMP, shift));
      el.style.transform = "translate3d(0," + shift.toFixed(1) + "px,0)";
    }
  }
};

let ticking = false;
const onScroll = () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => { frame(); ticking = false; });
};
frame();
window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("resize", frame);
window.addEventListener("load", frame);
// belt-and-suspenders: re-run the sweep off the compositor so above-fold content
// reveals even if the first pass ran before layout settled or rAF is unavailable.
setTimeout(frame, 120);
setTimeout(frame, 600);

// guest-list form (demo only)
const form = document.getElementById("signup");
const msg = document.getElementById("formMsg");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("email");
  if (!email.value || !email.checkValidity()) {
    msg.textContent = "A real address, if you please.";
    msg.classList.add("show");
    return;
  }
  msg.textContent = "You're on the list — watch for the password.";
  msg.classList.add("show");
  form.reset();
});
