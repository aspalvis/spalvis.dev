import { initParticles } from "./particles";

const heroCanvas = document.querySelector<HTMLCanvasElement>(".hero-particles");
if (heroCanvas) initParticles(heroCanvas);

// Mobile nav toggle
const navToggle = document.querySelector<HTMLButtonElement>(".nav-toggle");
const mainNav = document.querySelector<HTMLElement>(".main-nav");

if (navToggle && mainNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    navToggle.classList.toggle("active", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Close nav when clicking a link
  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      navToggle.classList.remove("active");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Header scroll shadow
const header = document.querySelector<HTMLElement>(".site-header");
if (header) {
  window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 20);
  }, { passive: true });
}

// Contact form validation
const contactForm = document.querySelector<HTMLFormElement>("#contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;

    const fields = contactForm.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(
      "input[required], textarea[required]"
    );

    fields.forEach((field) => {
      const error = field.parentElement?.querySelector<HTMLElement>(".form-error");
      field.classList.remove("error");
      if (error) error.textContent = "";

      if (!field.value.trim()) {
        valid = false;
        field.classList.add("error");
        if (error) error.textContent = `${field.labels?.[0]?.textContent || "This field"} is required.`;
      } else if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) {
        valid = false;
        field.classList.add("error");
        if (error) error.textContent = "Please enter a valid email address.";
      }
    });

    const status = document.querySelector<HTMLElement>("#form-status");
    if (valid && status) {
      status.className = "form-status success";
      status.textContent = "Thank you! Your message has been sent.";
      contactForm.reset();
    }
  });
}
