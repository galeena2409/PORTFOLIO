/* -------------------------------------------------------
   GALEENA AS — PORTFOLIO INTERACTIONS
   Vanilla JavaScript only. Keep each feature small/simple.
-------------------------------------------------------- */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-link");
const themeToggle = document.getElementById("themeToggle");
const backToTop = document.getElementById("backToTop");
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

// Mobile navigation: open/close the menu when the hamburger is clicked.
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

// Close the mobile menu after selecting a section.
navItems.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  });
});

// Theme switch. The selected theme is remembered in this browser.
const savedTheme = localStorage.getItem("galeena-theme");
if (savedTheme === "light") {
  document.body.classList.add("light-theme");
  themeToggle.textContent = "☾";
  themeToggle.setAttribute("aria-label", "Switch to dark mode");
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
  const isLight = document.body.classList.contains("light-theme");
  themeToggle.textContent = isLight ? "☾" : "☼";
  themeToggle.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
  localStorage.setItem("galeena-theme", isLight ? "light" : "dark");
});

// Reveal sections gently as they enter the screen.
const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

// Highlight the navigation item for the section currently on screen.
const sections = document.querySelectorAll("main section[id]");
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

// Back-to-top button appears after scrolling down.
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 500);
});
backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Simple typing animation for the hero role (no external library needed).
const heroRole = document.querySelector(".hero-role");
if (heroRole) {
  const roles = ["BCA 1st-Year Student", "Aspiring Developer", "Curious Problem Solver"];
  let roleIndex = 0;
  let characterIndex = roles[0].length;
  let deleting = true;
  const cursor = heroRole.querySelector(".typing-cursor");

  function typeRole() {
    const currentRole = roles[roleIndex];
    if (deleting) {
      characterIndex--;
      heroRole.firstChild.textContent = currentRole.slice(0, characterIndex);
      if (characterIndex <= 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
      }
    } else {
      characterIndex++;
      heroRole.firstChild.textContent = roles[roleIndex].slice(0, characterIndex);
      if (characterIndex >= roles[roleIndex].length) {
        deleting = true;
        window.setTimeout(typeRole, 1300);
        return;
      }
    }
    window.setTimeout(typeRole, deleting ? 55 : 90);
  }
  if (cursor) window.setTimeout(typeRole, 1800);
}

// Contact form validation. No message is sent to a server.
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  formFeedback.className = "form-feedback";

  if (name.length < 2) {
    showFormMessage("Please enter your name (at least 2 characters).", "error");
    return;
  }
  if (!emailPattern.test(email)) {
    showFormMessage("Please enter a valid email address.", "error");
    return;
  }
  if (subject.length < 2) {
    showFormMessage("Please add a short subject.", "error");
    return;
  }
  if (message.length < 10) {
    showFormMessage("Please write a message of at least 10 characters.", "error");
    return;
  }

  showFormMessage("Your details look valid! This demo does not send messages. Add a backend or form service to receive submissions.", "success");
});

function showFormMessage(message, type) {
  formFeedback.textContent = message;
  formFeedback.classList.add(type);
}

// Keep the footer year current automatically.
document.getElementById("year").textContent = new Date().getFullYear();

// Placeholder links are intentionally disabled until real URLs are added.
document.querySelectorAll('a[href="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    alert("Replace this placeholder with your real project, certificate or proof link.");
  });
});
