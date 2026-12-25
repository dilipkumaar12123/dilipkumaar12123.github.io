// Fade in on scroll (runs first so content is never stuck invisible)
const fadeElements = document.querySelectorAll(".fade-element");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  fadeElements.forEach((el) => observer.observe(el));
} else {
  fadeElements.forEach((el) => el.classList.add("visible"));
}

// Vanta animated background for intro section
window.addEventListener("load", () => {
  if (typeof VANTA !== "undefined" && typeof THREE !== "undefined") {
    VANTA.NET({
      el: "#intro",
      mouseControls: true,
      touchControls: true,
      gyroControls: false,
      minHeight: 200.00,
      minWidth: 200.00,
      scale: 1.00,
      scaleMobile: 1.00,
      color: 0xffffff,
      backgroundColor: 0x000000
    });
  } else {
    console.warn("Vanta or Three.js did not load. Check your internet connection or ad blocker.");
  }
});
