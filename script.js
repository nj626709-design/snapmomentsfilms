// Add the photographer's WhatsApp number here in international format, without + or spaces.
const WHATSAPP_NUMBER = "917798754405"; // Example format: 919876543210

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".main-nav a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("enquiryForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const details = [
    "Hello SnapMoments Films! I'd like to enquire about a booking.",
    `Name: ${form.get("name")}`,
    `Phone: ${form.get("phone")}`,
    `Occasion: ${form.get("event")}`,
    `Event date: ${form.get("date") || "Not decided"}`,
    `Details: ${form.get("message") || "Not provided"}`
  ].join("\n");

  if (!WHATSAPP_NUMBER) {
    alert("Please add the business WhatsApp number in script.js before using the enquiry form.");
    return;
  }
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(details)}`, "_blank", "noopener");
});

// Gentle pointer parallax for desktop; disabled for touch and reduced-motion preferences.
const hero = document.querySelector(".hero");
const heroImage = document.querySelector(".hero-image");
if (window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  hero.addEventListener("pointermove", (event) => {
    const bounds = hero.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    heroImage.style.transform = `scale(1.09) translate(${x * -10}px, ${y * -8}px)`;
  });
  hero.addEventListener("pointerleave", () => { heroImage.style.transform = ""; });
}
