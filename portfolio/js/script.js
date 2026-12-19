// ===== 1. Année automatique =====
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// ===== 2. Menu mobile =====
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "✕" : "☰";
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "☰";
    });
  });
}

// ===== 3. Fonctionnalité JS n°1 : Mode sombre / clair =====
const themeToggle = document.getElementById("theme-toggle");
const THEME_KEY = "donya_cv_theme";

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark-mode", isDark);
  if (themeToggle) {
    themeToggle.textContent = isDark ? "☀️" : "🌙";
  }
}

const savedTheme = localStorage.getItem(THEME_KEY) || "light";
applyTheme(savedTheme);

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const nextTheme = document.body.classList.contains("dark-mode") ? "light" : "dark";
    applyTheme(nextTheme);
    localStorage.setItem(THEME_KEY, nextTheme);
  });
}

// ===== 4. Fonctionnalité JS n°2 : Bouton « Retour en haut » =====
const backToTopBtn = document.getElementById("back-to-top");

window.addEventListener("scroll", () => {
  if (!backToTopBtn) return;
  backToTopBtn.classList.toggle("visible", window.scrollY > 300);
});

if (backToTopBtn) {
  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// ===== 5. Fonctionnalité JS n°3 : Animation des compétences au scroll =====
const skillFills = document.querySelectorAll(".skill-fill");

function animateSkills() {
  skillFills.forEach((bar) => {
    const level = bar.dataset.level;
    bar.style.width = `${level}%`;
  });
}

if ("IntersectionObserver" in window && skillFills.length > 0) {
  const skillsSection = document.getElementById("competences");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateSkills();
          observer.disconnect();
        }
      });
    },
    { threshold: 0.25 }
  );
  if (skillsSection) observer.observe(skillsSection);
} else {
  animateSkills();
}

// ===== 6. Validation côté client du formulaire de contact =====
const contactForm = document.getElementById("contact-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");
const errorName = document.getElementById("error-name");
const errorEmail = document.getElementById("error-email");
const errorMessage = document.getElementById("error-message");
const formFeedback = document.getElementById("form-feedback");

function setFieldError(input, errorEl, message) {
  errorEl.textContent = message;
  input.classList.toggle("invalid", Boolean(message));
}

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formFeedback.textContent = "";

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    let isValid = true;

    if (name.length < 2) {
      setFieldError(nameInput, errorName, "Veuillez saisir votre nom (au moins 2 caractères).");
      isValid = false;
    } else {
      setFieldError(nameInput, errorName, "");
    }

    if (!emailRegex.test(email)) {
      setFieldError(emailInput, errorEmail, "Veuillez saisir une adresse email valide.");
      isValid = false;
    } else {
      setFieldError(emailInput, errorEmail, "");
    }

    if (message.length < 10) {
      setFieldError(messageInput, errorMessage, "Votre message doit contenir au moins 10 caractères.");
      isValid = false;
    } else {
      setFieldError(messageInput, errorMessage, "");
    }

    if (isValid) {
      formFeedback.textContent = `Merci ${name} ! Votre message a bien été validé et enregistré.`;
      contactForm.reset();
    }
  });
}