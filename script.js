const moreInfoButton = document.querySelector("#more-info-button");
const moreInfo = document.querySelector("#more-info");

moreInfoButton.addEventListener("click", function () {
  const isHidden = moreInfo.hidden;

  moreInfo.hidden = !isHidden;
  moreInfoButton.setAttribute("aria-expanded", isHidden);

  if (isHidden) {
    moreInfoButton.textContent = "Show Less About Me";
  } else {
    moreInfoButton.textContent = "Show More About Me";
  }
});

const contactForm = document.querySelector("#contact-form");
const successMessage = document.querySelector("#form-success");

const formFields = [
  {
    input: document.querySelector("#name"),
    error: document.querySelector("#name-error"),
    message: "Please enter your name."
  },
  {
    input: document.querySelector("#email"),
    error: document.querySelector("#email-error"),
    message: "Please enter a valid email address."
  },
  {
    input: document.querySelector("#subject"),
    error: document.querySelector("#subject-error"),
    message: "Please enter a subject."
  },
  {
    input: document.querySelector("#message"),
    error: document.querySelector("#message-error"),
    message: "Please enter a message."
  }
];

function fieldIsValid(field) {
  if (field.input.value.trim() === "") {
    return false;
  }

  if (field.input.type === "email") {
    return field.input.validity.valid;
  }

  return true;
}

function showFieldError(field) {
  field.error.textContent = field.message;
  field.input.setAttribute("aria-invalid", "true");
}

function clearFieldError(field) {
  field.error.textContent = "";
  field.input.removeAttribute("aria-invalid");
}

formFields.forEach(function (field) {
  field.input.addEventListener("input", function () {
    if (fieldIsValid(field)) {
      clearFieldError(field);
    }

    successMessage.textContent = "";
  });
});

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  let formIsValid = true;

  formFields.forEach(function (field) {
    if (fieldIsValid(field)) {
      clearFieldError(field);
    } else {
      showFieldError(field);
      formIsValid = false;
    }
  });

  if (formIsValid) {
    successMessage.textContent =
      "Thank you! Your message passed validation successfully.";
    contactForm.reset();
  } else {
    const firstInvalidField = document.querySelector(
      '[aria-invalid="true"]'
    );
    firstInvalidField.focus();
  }
});
