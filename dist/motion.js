const motionPreference = matchMedia("(prefers-reduced-motion: reduce)");
const poster = document.querySelector("[data-parallax]");
let frame = 0;

function updatePoster() {
  frame = 0;
  const bounds = poster.getBoundingClientRect();
  if (bounds.bottom <= 0 || bounds.top >= innerHeight) return;
  const distance = Math.max(-260, Math.min(260, innerHeight / 2 - bounds.top - bounds.height / 2));
  poster.style.setProperty("--logo-offset", distance * 0.09 + "px");
  poster.style.setProperty("--grid-offset", distance * 0.24 + "px");
}

function schedulePoster() {
  if (!frame) frame = requestAnimationFrame(updatePoster);
}

function applyMotionPreference() {
  if (motionPreference.matches) {
    window.removeEventListener("scroll", schedulePoster);
    window.removeEventListener("resize", schedulePoster);
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    poster.style.removeProperty("--logo-offset");
    poster.style.removeProperty("--grid-offset");
    return;
  }
  window.addEventListener("scroll", schedulePoster, {passive: true});
  window.addEventListener("resize", schedulePoster);
  schedulePoster();
}

applyMotionPreference();
motionPreference.addEventListener("change", applyMotionPreference);

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      if (!motionPreference.matches) entry.target.classList.add("revealed");
      observer.unobserve(entry.target);
    }
  }, {threshold: 0.12});
  document.querySelectorAll("[data-reveal]").forEach((element) => observer.observe(element));
}

const siteHeader = document.querySelector('header.top');
if (siteHeader) {
  const syncHeader = () => siteHeader.classList.toggle('floating', window.scrollY > 12);
  window.addEventListener('scroll', syncHeader, {passive:true});
  window.addEventListener('pageshow', syncHeader);
  syncHeader();
}
