/**
 * Kent Brothers Automotive — script.js
 * Mobile nav toggle + appointment form validation
 */

(function () {
  "use strict";

  /* --------------------------------------------------------------------------
     Mobile navigation
     -------------------------------------------------------------------------- */
  const navToggle = document.querySelector(".nav-toggle");
  const mainNav = document.querySelector(".main-nav");

  if (navToggle && mainNav) {
    navToggle.addEventListener("click", function () {
      const isOpen = mainNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.setAttribute(
        "aria-label",
        isOpen ? "Close menu" : "Open menu"
      );
    });

    // Close menu when a link is clicked (better mobile UX)
    mainNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mainNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Open menu");
      });
    });

    // Close on Escape
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && mainNav.classList.contains("is-open")) {
        mainNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Open menu");
        navToggle.focus();
      }
    });
  }

  /* --------------------------------------------------------------------------
     Mark body for mobile call bar spacing
     -------------------------------------------------------------------------- */
  document.body.classList.add("has-mobile-bar");

  /* --------------------------------------------------------------------------
     Appointment request form — front-end validation only
     -------------------------------------------------------------------------- */
  const form = document.getElementById("appointment-form");

  if (!form) return;

  const successEl = document.getElementById("form-success");

  /**
   * Show or clear an error on a field group
   */
  function setFieldError(input, message) {
    const group = input.closest(".form-group");
    if (!group) return;

    const errorEl = group.querySelector(".error-msg");
    if (message) {
      group.classList.add("has-error");
      input.classList.add("error");
      input.setAttribute("aria-invalid", "true");
      if (errorEl) errorEl.textContent = message;
    } else {
      group.classList.remove("has-error");
      input.classList.remove("error");
      input.removeAttribute("aria-invalid");
      if (errorEl) errorEl.textContent = "";
    }
  }

  function isValidEmail(value) {
    // Practical email check — not overly strict
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function isValidPhone(value) {
    // Allow common formats: (406) 728-1747, 406-728-1747, 4067281747, etc.
    const digits = value.replace(/\D/g, "");
    return digits.length >= 10 && digits.length <= 15;
  }

  function validateField(input) {
    const name = input.name;
    const value = input.value.trim();

    if (input.hasAttribute("required") && !value) {
      setFieldError(input, "This field is required.");
      return false;
    }

    if (name === "email" && value && !isValidEmail(value)) {
      setFieldError(input, "Please enter a valid email address.");
      return false;
    }

    if (name === "phone" && value && !isValidPhone(value)) {
      setFieldError(input, "Please enter a valid phone number (at least 10 digits).");
      return false;
    }

    setFieldError(input, "");
    return true;
  }

  // Live validation on blur
  form.querySelectorAll("input, textarea").forEach(function (input) {
    input.addEventListener("blur", function () {
      validateField(input);
    });

    input.addEventListener("input", function () {
      // Clear error as the user types if the field becomes valid
      if (input.classList.contains("error")) {
        validateField(input);
      }
    });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const fields = form.querySelectorAll("input, textarea");
    let firstInvalid = null;
    let allValid = true;

    fields.forEach(function (input) {
      if (!validateField(input)) {
        allValid = false;
        if (!firstInvalid) firstInvalid = input;
      }
    });

    if (!allValid) {
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    // Front-end only: show success message (no backend yet)
    if (successEl) {
      successEl.classList.add("visible");
      successEl.setAttribute("tabindex", "-1");
      successEl.focus();
    }

    form.reset();

    // Scroll success into view on small screens
    if (successEl) {
      successEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  });
})();
