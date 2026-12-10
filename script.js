"use strict";

const navToggle = document.querySelector(".nav-toggle");
const mainNav = document.querySelector("#main-nav");

if (navToggle && mainNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.querySelector(".sr-only").textContent = isOpen ? "Close navigation" : "Open navigation";
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && mainNav.classList.contains("open")) {
      mainNav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.querySelector(".sr-only").textContent = "Open navigation";
      navToggle.focus();
    }
  });
}

const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".project-card[data-category]");
const filterStatus = document.querySelector("#filter-status");

if (filterButtons.length && projectCards.length && filterStatus) {
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      let visibleCount = 0;

      filterButtons.forEach((item) => {
        const selected = item === button;
        item.classList.toggle("active", selected);
        item.setAttribute("aria-pressed", String(selected));
      });

      projectCards.forEach((card) => {
        const shouldShow = filter === "all" || card.dataset.category === filter;
        card.hidden = !shouldShow;
        if (shouldShow) visibleCount += 1;
      });

      filterStatus.textContent = filter === "all"
        ? `Showing all ${visibleCount} projects.`
        : `Showing ${visibleCount} ${button.textContent} project.`;
    });
  });
}

const contactForm = document.querySelector("#contact-form");

if (contactForm) {
  const successMessage = document.querySelector("#form-success");
  const fields = [
    { input: document.querySelector("#name"), error: document.querySelector("#name-error"), message: "Please enter your name." },
    { input: document.querySelector("#email"), error: document.querySelector("#email-error"), message: "Please enter a valid email address." },
    { input: document.querySelector("#subject"), error: document.querySelector("#subject-error"), message: "Please enter a subject." },
    { input: document.querySelector("#message"), error: document.querySelector("#message-error"), message: "Please enter a message." }
  ];

  function isValid(field) {
    if (!field.input.value.trim()) return false;
    if (field.input.type === "email") return field.input.validity.valid;
    return true;
  }

  function updateField(field) {
    const valid = isValid(field);
    field.error.textContent = valid ? "" : field.message;
    if (valid) field.input.removeAttribute("aria-invalid");
    else field.input.setAttribute("aria-invalid", "true");
    return valid;
  }

  fields.forEach((field) => {
    field.input.addEventListener("input", () => {
      if (field.input.hasAttribute("aria-invalid")) updateField(field);
      successMessage.textContent = "";
    });
  });

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const invalidFields = fields.filter((field) => !updateField(field));

    if (invalidFields.length) {
      successMessage.textContent = "Please correct the fields marked above.";
      successMessage.classList.add("error-status");
      invalidFields[0].input.focus();
      return;
    }

    successMessage.classList.remove("error-status");
    successMessage.textContent = "Thank you! Your message passed validation successfully.";
    contactForm.reset();
  });
}
