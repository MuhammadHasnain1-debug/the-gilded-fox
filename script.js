// reveal-on-scroll — reveal-ready gates the hidden state, so JS-off leaves content visible.
// A manual sweep is used (not just IntersectionObserver) so it never depends on a compositor.
document.body.classList.add("reveal-ready");

let items = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));
const sweep = () => {
  const vh = window.innerHeight;
  items = items.filter((el) => {
    if (el.getBoundingClientRect().top < vh * 0.88) {
      el.classList.add("in");
      return false;
    }
    return true;
  });
};
sweep();
window.addEventListener("scroll", sweep, { passive: true });
window.addEventListener("resize", sweep);
window.addEventListener("load", sweep);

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
