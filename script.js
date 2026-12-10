const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");
const yearLabel = document.querySelector("#current-year");

if (yearLabel) {
  yearLabel.textContent = new Date().getFullYear();
}

if (menuButton && navigation) {
  const navigationLinks = Array.from(navigation.querySelectorAll('a[href^="#"]'));
  const updateActiveNavigation = () => {
    const header = document.querySelector(".site-header");
    const scrollPosition = window.scrollY + (header?.offsetHeight || 0) + 160;
    let activeLink = null;

    for (const link of navigationLinks) {
      const section = document.querySelector(link.getAttribute("href"));
      const sectionTop = section ? section.getBoundingClientRect().top + window.scrollY : Infinity;
      if (sectionTop <= scrollPosition) {
        activeLink = link;
      }
    }

    for (const link of navigationLinks) {
      if (link === activeLink) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    }
  };

  const closeMenu = ({ restoreFocus = false } = {}) => {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    navigation.classList.remove("is-open");
    if (restoreFocus) {
      menuButton.focus();
    }
  };

  menuButton.addEventListener("click", () => {
    const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isExpanded));
    menuButton.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
    navigation.classList.toggle("is-open", !isExpanded);
  });

  navigation.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
      closeMenu({ restoreFocus: true });
    }
  });

  document.addEventListener("click", (event) => {
    if (
      menuButton.getAttribute("aria-expanded") === "true"
      && event.target instanceof Node
      && !navigation.contains(event.target)
      && !menuButton.contains(event.target)
    ) {
      closeMenu();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth >= 901) {
      closeMenu();
    }
    updateActiveNavigation();
  });

  window.addEventListener("scroll", updateActiveNavigation, { passive: true });
  updateActiveNavigation();
}

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealTargets = document.querySelectorAll(
  "#about .section-heading, #about .about-copy, "
  + "#education .section-heading, #education .education-item, "
  + "#skills .section-heading, #skills .section-content, #skills .skill-card, "
  + "#projects .section-heading, #projects .project-card, "
  + "#certifications .section-heading, #certifications .recognition-card, "
  + "#contact .contact-heading, #contact .contact-details, #contact .contact-form",
);

if (!prefersReducedMotion && "IntersectionObserver" in window) {
  document.documentElement.classList.add("motion-ready");

  const revealObserver = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    }
  }, {
    threshold: 0.12,
    rootMargin: "0px 0px -24px 0px",
  });

  for (const target of revealTargets) {
    target.classList.add("scroll-reveal");
    revealObserver.observe(target);
  }
}

function createContactEmailUrl(formData) {
  const recipient = "drakshadraksha854@gmail.com";
  const subject = String(formData.get("subject") || "")
    .replace(/[\r\n]+/g, " ")
    .replace(/\b(bcc|cc|to)\s*:/gi, "$1 -")
    .trim();
  const message = [
    `Name: ${String(formData.get("name") || "").trim()}`,
    `Email: ${String(formData.get("email") || "").trim()}`,
    "",
    String(formData.get("message") || "").trim(),
  ].join("\n");

  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
}

const contactForm = document.querySelector("#contact-form");
const contactFormStatus = document.querySelector("#contact-form-status");

if (contactForm instanceof HTMLFormElement) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(contactForm);
    const emailUrl = createContactEmailUrl(formData);

    if (contactFormStatus) {
      contactFormStatus.textContent = "Your email app should open with this message. Review and send it there; the website does not send or store messages.";
    }

    window.location.href = emailUrl;
  });
}
