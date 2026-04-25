// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Mobile nav toggle
const navToggle = document.getElementById("navToggle");
const mobileNav = document.getElementById("mobileNav");
if (navToggle && mobileNav) {
  navToggle.addEventListener("click", () => {
    mobileNav.classList.toggle("hidden");
  });
  mobileNav.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => mobileNav.classList.add("hidden"))
  );
}

// Reveal on scroll
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    });
  },
  { threshold: 0.08 }
);
document
  .querySelectorAll("section, figure, .rounded-xl")
  .forEach((el) => {
    el.classList.add("reveal");
    io.observe(el);
  });

// Global image-missing placeholder (called from onerror in HTML)
window.placeholder = function (label, path) {
  const div = document.createElement("div");
  div.className = "asset-placeholder";
  div.innerHTML = `
    <div>
      <div class="label">${label}</div>
      <div class="path">${path}</div>
      <div class="hint">Drop the exported file here to replace this placeholder.</div>
    </div>`;
  return div;
};
