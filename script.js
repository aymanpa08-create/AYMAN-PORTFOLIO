// Ayman P A portfolio — vanilla JavaScript, with beginner-friendly comments.

document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const navItems = document.querySelectorAll(".nav-link");
  const themeToggle = document.getElementById("themeToggle");
  const backToTop = document.getElementById("backToTop");
  const sections = document.querySelectorAll("main section[id]");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Mobile navigation: open/close the menu and close it after a link is chosen.
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  });

  navItems.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Smooth-scroll for in-page links. CSS also provides smooth scrolling as a fallback.
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const target = document.querySelector(link.getAttribute("href"));
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
      }
    });
  });

  // Theme toggle. The selected theme is remembered in this browser.
  const savedTheme = localStorage.getItem("ayman-portfolio-theme");
  if (savedTheme === "light") document.body.classList.add("light-theme");
  updateThemeButton();

  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");
    localStorage.setItem("ayman-portfolio-theme",
      document.body.classList.contains("light-theme") ? "light" : "dark");
    updateThemeButton();
  });

  function updateThemeButton() {
    const isLight = document.body.classList.contains("light-theme");
    themeToggle.textContent = isLight ? "☾" : "☼";
    themeToggle.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");
  }

  // Simple typing effect for the hero role.
  const typedRole = document.getElementById("typedRole");
  const roles = ["BCA student", "curious problem-solver", "future tech creator"];
  let roleIndex = 0, letterIndex = 0, deleting = false;

  function typeRole() {
    if (reducedMotion) {
      typedRole.textContent = roles[0];
      return;
    }
    const current = roles[roleIndex];
    typedRole.textContent = current.substring(0, letterIndex);
    if (!deleting && letterIndex < current.length) {
      letterIndex++;
      setTimeout(typeRole, 85);
    } else if (deleting && letterIndex > 0) {
      letterIndex--;
      setTimeout(typeRole, 42);
    } else {
      deleting = !deleting;
      if (!deleting) roleIndex = (roleIndex + 1) % roles.length;
      setTimeout(typeRole, deleting ? 1150 : 250);
    }
  }
  typeRole();

  // Reveal sections as they enter the viewport.
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reducedMotion) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  // Highlight the navigation link for the section currently on screen.
  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navItems.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
          });
        }
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach((section) => sectionObserver.observe(section));
  }

  // Show the back-to-top control after scrolling down.
  window.addEventListener("scroll", () => {
    backToTop.classList.toggle("visible", window.scrollY > 500);
  });
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
  });

  // Project links are intentional placeholders. Warn before following an empty link.
  document.querySelectorAll(".placeholder-link").forEach((link) => {
    link.addEventListener("click", (event) => {
      if (link.getAttribute("href") === "#") {
        event.preventDefault();
        alert("Placeholder link: add your real project, certificate or achievement URL here.");
      }
    });
  });

  // Certificate preview modal. Replace placeholder text and link the real certificate file.
  const modal = document.getElementById("certificateModal");
  const modalTitle = document.getElementById("modalTitle");
  document.querySelectorAll(".certificate-button").forEach((button) => {
    button.addEventListener("click", () => {
      modalTitle.textContent = button.dataset.certificate;
      modal.hidden = false;
      document.body.style.overflow = "hidden";
    });
  });
  modal.querySelectorAll("[data-close-modal]").forEach((control) => {
    control.addEventListener("click", closeModal);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) closeModal();
  });
  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  // Front-end validation only. No message is sent without a backend service.
  const contactForm = document.getElementById("contactForm");
  const formFeedback = document.getElementById("formFeedback");
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formFeedback.classList.remove("error");
    const name = contactForm.elements.name.value.trim();
    const email = contactForm.elements.email.value.trim();
    const subject = contactForm.elements.subject.value.trim();
    const message = contactForm.elements.message.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name.length < 2) return showFormError("Please enter your name (at least 2 characters).");
    if (!emailPattern.test(email)) return showFormError("Please enter a valid email address.");
    if (subject.length < 2) return showFormError("Please add a short subject.");
    if (message.length < 10) return showFormError("Please write a message of at least 10 characters.");

    formFeedback.textContent = "Looks good! This demo does not send messages yet. Connect a backend or form service to receive it.";
    contactForm.reset();
  });

  function showFormError(message) {
    formFeedback.textContent = message;
    formFeedback.classList.add("error");
  }

  // Keep the footer year current automatically.
  document.getElementById("currentYear").textContent = new Date().getFullYear();
});
