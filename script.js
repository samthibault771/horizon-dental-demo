/* =========================================================
   CLINIQUE DENTAIRE HORIZON
   Main JavaScript
   ========================================================= */

/* -------------------------
   SELECT ELEMENTS
------------------------- */

const languageBtn = document.getElementById("languageBtn");
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
const header = document.querySelector(".header");

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  const question = item.querySelector(".faq-question");
  const answer = item.querySelector(".faq-answer");
  const symbol = item.querySelector(".faq-symbol");

  question.addEventListener("click", () => {
    const isOpen = item.classList.contains("active");

    faqItems.forEach((otherItem) => {
      otherItem.classList.remove("active");

      const otherQuestion = otherItem.querySelector(".faq-question");
      const otherSymbol = otherItem.querySelector(".faq-symbol");

      otherQuestion.setAttribute("aria-expanded", "false");
      otherSymbol.textContent = "+";
    });

    if (!isOpen) {
      item.classList.add("active");
      question.setAttribute("aria-expanded", "true");
      symbol.textContent = "−";
    }
  });
});
/* -------------------------
   CURRENT LANGUAGE
------------------------- */

let currentLanguage = localStorage.getItem("dentistLanguage") || "en";

/* -------------------------
   UPDATE LANGUAGE
------------------------- */

function updateLanguage(language) {
  currentLanguage = language;

  document.documentElement.lang = language;

  const translatedElements = document.querySelectorAll("[data-en][data-fr]");

  translatedElements.forEach((element) => {
    const translation = element.getAttribute(`data-${language}`);

    if (translation) {
      element.textContent = translation;
    }
  });

  languageBtn.textContent = language === "en" ? "FR" : "EN";

  localStorage.setItem("dentistLanguage", language);

  updateDocumentTitle(language);
  updateFormMessageLanguage();
}

/* -------------------------
   DOCUMENT TITLE
------------------------- */

function updateDocumentTitle(language) {
  if (language === "fr") {
    document.title =
      "Clinique Dentaire Horizon | Soins dentaires modernes";
  } else {
    document.title =
      "Clinique Dentaire Horizon | Modern Dental Care";
  }
}

/* -------------------------
   LANGUAGE BUTTON
------------------------- */

languageBtn.addEventListener("click", () => {
  const newLanguage = currentLanguage === "en" ? "fr" : "en";
  updateLanguage(newLanguage);
});

/* -------------------------
   MOBILE MENU
------------------------- */

function openMenu() {
  nav.classList.add("active");
  document.body.classList.add("menu-open");

  menuBtn.textContent = "✕";
  menuBtn.setAttribute("aria-label", "Close navigation");
}

function closeMenu() {
  nav.classList.remove("active");
  document.body.classList.remove("menu-open");

  menuBtn.textContent = "☰";
  menuBtn.setAttribute("aria-label", "Open navigation");
}

function toggleMenu() {
  if (nav.classList.contains("active")) {
    closeMenu();
  } else {
    openMenu();
  }
}

menuBtn.addEventListener("click", toggleMenu);

navLinks.forEach((link) => {
  link.addEventListener("click", closeMenu);
});

/* -------------------------
   CLOSE MENU ON RESIZE
------------------------- */

window.addEventListener("resize", () => {
  if (window.innerWidth > 900) {
    closeMenu();
  }
});

/* -------------------------
   HEADER SCROLL EFFECT
------------------------- */

function updateHeader() {
  if (window.scrollY > 30) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
}

window.addEventListener("scroll", updateHeader);

updateHeader();

/* -------------------------
   FAQ ACCORDION
------------------------- */

faqItems.forEach((item) => {
  const question = item.querySelector(".faq-question");
  const answer = item.querySelector(".faq-answer");

  question.addEventListener("click", () => {
    const isActive = item.classList.contains("active");

    faqItems.forEach((otherItem) => {
      const otherAnswer = otherItem.querySelector(".faq-answer");

      otherItem.classList.remove("active");
      otherAnswer.style.maxHeight = null;
    });

    if (!isActive) {
      item.classList.add("active");
      answer.style.maxHeight = `${answer.scrollHeight}px`;
    }
  });
});

/* -------------------------
   FORM VALIDATION
------------------------- */

function showFormMessage(type, englishMessage, frenchMessage) {
  formMessage.classList.remove("success", "error");

  formMessage.classList.add(type);

  formMessage.dataset.messageEn = englishMessage;
  formMessage.dataset.messageFr = frenchMessage;

  formMessage.textContent =
    currentLanguage === "fr" ? frenchMessage : englishMessage;
}

function updateFormMessageLanguage() {
  if (!formMessage.textContent.trim()) {
    return;
  }

  const englishMessage = formMessage.dataset.messageEn;
  const frenchMessage = formMessage.dataset.messageFr;

  if (!englishMessage || !frenchMessage) {
    return;
  }

  formMessage.textContent =
    currentLanguage === "fr" ? frenchMessage : englishMessage;
}

function isValidEmail(email) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailPattern.test(email);
}

function cleanPhoneNumber(phoneNumber) {
  return phoneNumber.replace(/\D/g, "");
}

function isValidPhone(phoneNumber) {
  const cleanedPhone = cleanPhoneNumber(phoneNumber);
  return cleanedPhone.length >= 10;
}

appointmentForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const firstName = document.getElementById("firstName").value.trim();
  const lastName = document.getElementById("lastName").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const service = document.getElementById("service").value;

  if (!firstName || !lastName || !email || !phone || !service) {
    showFormMessage(
      "error",
      "Please complete all required fields.",
      "Veuillez remplir tous les champs obligatoires."
    );

    return;
  }

  if (!isValidEmail(email)) {
    showFormMessage(
      "error",
      "Please enter a valid email address.",
      "Veuillez entrer une adresse courriel valide."
    );

    return;
  }

  if (!isValidPhone(phone)) {
    showFormMessage(
      "error",
      "Please enter a valid phone number.",
      "Veuillez entrer un numéro de téléphone valide."
    );

    return;
  }

  showFormMessage(
    "success",
    `Thank you, ${firstName}. Your appointment request has been received. Our team will contact you shortly.`,
    `Merci, ${firstName}. Votre demande de rendez-vous a été reçue. Notre équipe communiquera avec vous sous peu.`
  );

  appointmentForm.reset();
});

/* -------------------------
   PHONE NUMBER FORMATTING
------------------------- */

const phoneInput = document.getElementById("phone");

phoneInput.addEventListener("input", (event) => {
  let phoneNumber = event.target.value.replace(/\D/g, "").slice(0, 10);

  if (phoneNumber.length > 6) {
    phoneNumber = `(${phoneNumber.slice(0, 3)}) ${phoneNumber.slice(
      3,
      6
    )}-${phoneNumber.slice(6)}`;
  } else if (phoneNumber.length > 3) {
    phoneNumber = `(${phoneNumber.slice(0, 3)}) ${phoneNumber.slice(3)}`;
  } else if (phoneNumber.length > 0) {
    phoneNumber = `(${phoneNumber}`;
  }

  event.target.value = phoneNumber;
});

/* -------------------------
   SCROLL REVEAL ANIMATIONS
------------------------- */

const revealSelectors = [
  ".section-heading",
  ".service-card",
  ".about-image",
  ".about-content",
  ".team-card",
  ".technology-item",
  ".testimonial-card",
  ".faq-item",
  ".appointment-content",
  ".appointment-form",
  ".contact-card",
];

revealSelectors.forEach((selector) => {
  const elements = document.querySelectorAll(selector);

  elements.forEach((element) => {
    element.classList.add("reveal");
  });
});

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.14,
    rootMargin: "0px 0px -45px 0px",
  }
);

document.querySelectorAll(".reveal").forEach((element) => {
  revealObserver.observe(element);
});

/* -------------------------
   STAGGER CARD ANIMATIONS
------------------------- */

const staggerGroups = [
  ".services-grid .service-card",
  ".team-grid .team-card",
  ".testimonials-grid .testimonial-card",
  ".contact-grid .contact-card",
];

staggerGroups.forEach((selector) => {
  const elements = document.querySelectorAll(selector);

  elements.forEach((element, index) => {
    element.style.transitionDelay = `${index * 90}ms`;
  });
});

/* -------------------------
   ACTIVE NAVIGATION LINK
------------------------- */

const sections = document.querySelectorAll("main section[id]");

function updateActiveNavigation() {
  const scrollPosition = window.scrollY + 180;

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute("id");

    if (
      scrollPosition >= sectionTop &&
      scrollPosition < sectionTop + sectionHeight
    ) {
      navLinks.forEach((link) => {
        link.classList.remove("active-link");

        if (link.getAttribute("href") === `#${sectionId}`) {
          link.classList.add("active-link");
        }
      });
    }
  });
}

window.addEventListener("scroll", updateActiveNavigation);

/* -------------------------
   SMOOTH ANCHOR SCROLLING
------------------------- */

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const destinationId = link.getAttribute("href");

    if (destinationId === "#") {
      return;
    }

    const destination = document.querySelector(destinationId);

    if (!destination) {
      return;
    }

    event.preventDefault();

    const headerHeight = header.offsetHeight;
    const destinationTop =
      destination.getBoundingClientRect().top +
      window.scrollY -
      headerHeight;

    window.scrollTo({
      top: destinationTop,
      behavior: "smooth",
    });
  });
});

/* -------------------------
   SET CURRENT YEAR
------------------------- */

currentYear.textContent = new Date().getFullYear();

/* -------------------------
   INITIAL PAGE SETTINGS
------------------------- */

updateLanguage(currentLanguage);
updateActiveNavigation();