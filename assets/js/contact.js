/* ==========================================================================
   AKURATE TECH SERVICES — CONTACT.JS
   Handles: contact form validation and simulated submission
   Note: This is front-end validation only. Since the site is hosted on
   GitHub Pages with no backend, actual delivery requires wiring this
   form up to a service such as Formspree, Netlify Forms, or a custom
   API endpoint. See README.md for suggested integration steps.
   ========================================================================== */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    initContactForm();
  });

  function initContactForm() {
    var form = document.getElementById('contact-form');
    if (!form) return;

    var successBanner = document.getElementById('form-success');

    var fields = {
      name: {
        el: document.getElementById('name'),
        errorEl: document.getElementById('name-error'),
        validate: validateName
      },
      email: {
        el: document.getElementById('email'),
        errorEl: document.getElementById('email-error'),
        validate: validateEmail
      },
      phone: {
        el: document.getElementById('phone'),
        errorEl: document.getElementById('phone-error'),
        validate: validatePhone
      },
      subject: {
        el: document.getElementById('subject'),
        errorEl: document.getElementById('subject-error'),
        validate: validateSubject
      },
      message: {
        el: document.getElementById('message'),
        errorEl: document.getElementById('message-error'),
        validate: validateMessage
      },
      consent: {
        el: document.getElementById('consent'),
        errorEl: document.getElementById('consent-error'),
        validate: validateConsent
      }
    };

    // Validate on blur for immediate, non-intrusive feedback
    Object.keys(fields).forEach(function (key) {
      var field = fields[key];
      if (!field.el) return;

      var eventType = field.el.type === 'checkbox' ? 'change' : 'blur';
      field.el.addEventListener(eventType, function () {
        runFieldValidation(field);
      });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      var isFormValid = true;

      Object.keys(fields).forEach(function (key) {
        var field = fields[key];
        if (!field.el) return;

        var valid = runFieldValidation(field);
        if (!valid) isFormValid = false;
      });

      if (!isFormValid) {
        // Move focus to the first invalid field for accessibility
        var firstInvalid = form.querySelector('.is-invalid');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      submitForm(form, successBanner);
    });

    function runFieldValidation(field) {
      var result = field.validate(field.el.value, field.el);
      setFieldState(field, result);
      return result.valid;
    }

    function setFieldState(field, result) {
      if (!field.errorEl) return;

      if (result.valid) {
        field.el.classList.remove('is-invalid');
        field.el.removeAttribute('aria-invalid');
        field.errorEl.textContent = '';
        field.errorEl.classList.remove('is-visible');
      } else {
        field.el.classList.add('is-invalid');
        field.el.setAttribute('aria-invalid', 'true');
        field.errorEl.textContent = result.message;
        field.errorEl.classList.add('is-visible');
      }
    }
  }

  /**
   * Simulates a successful submission since GitHub Pages cannot process
   * form data server-side. Displays a success banner, resets the form,
   * and moves focus to the banner for screen reader users.
   */
  function submitForm(form, successBanner) {
    var submitBtn = form.querySelector('[type="submit"]');
    var originalText = submitBtn ? submitBtn.textContent : '';

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span class="form-status-spinner" aria-hidden="true"></span> Sending&hellip;';
    }

    // Simulate network delay
    window.setTimeout(function () {
      form.reset();

      // Clear any lingering invalid states after reset
      form.querySelectorAll('.is-invalid').forEach(function (el) {
        el.classList.remove('is-invalid');
        el.removeAttribute('aria-invalid');
      });
      form.querySelectorAll('.form-error.is-visible').forEach(function (el) {
        el.classList.remove('is-visible');
        el.textContent = '';
      });

      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }

      if (successBanner) {
        successBanner.classList.add('is-visible');
        successBanner.setAttribute('tabindex', '-1');
        successBanner.focus();

        window.setTimeout(function () {
          successBanner.classList.remove('is-visible');
        }, 8000);
      }
    }, 900);
  }

  /* ==========================================================================
     FIELD VALIDATORS
     Each returns { valid: boolean, message: string }
     ========================================================================== */

  function validateName(value) {
    var trimmed = value.trim();
    if (trimmed.length === 0) {
      return { valid: false, message: 'Please enter your full name.' };
    }
    if (trimmed.length < 2) {
      return { valid: false, message: 'Name must be at least 2 characters.' };
    }
    if (trimmed.length > 80) {
      return { valid: false, message: 'Name must be under 80 characters.' };
    }
    return { valid: true, message: '' };
  }

  function validateEmail(value) {
    var trimmed = value.trim();
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (trimmed.length === 0) {
      return { valid: false, message: 'Please enter your email address.' };
    }
    if (!emailPattern.test(trimmed)) {
      return { valid: false, message: 'Please enter a valid email address.' };
    }
    return { valid: true, message: '' };
  }

  function validatePhone(value) {
    var trimmed = value.trim();

    // Phone is optional — only validate format if something was entered
    if (trimmed.length === 0) {
      return { valid: true, message: '' };
    }

    var phonePattern = /^[+]?[\d\s()-]{7,20}$/;
    if (!phonePattern.test(trimmed)) {
      return { valid: false, message: 'Please enter a valid phone number.' };
    }
    return { valid: true, message: '' };
  }

  function validateSubject(value) {
    if (value.trim().length === 0 || value === 'placeholder') {
      return { valid: false, message: 'Please select a subject.' };
    }
    return { valid: true, message: '' };
  }

  function validateMessage(value) {
    var trimmed = value.trim();
    if (trimmed.length === 0) {
      return { valid: false, message: 'Please enter a message.' };
    }
    if (trimmed.length < 10) {
      return { valid: false, message: 'Message must be at least 10 characters.' };
    }
    if (trimmed.length > 2000) {
      return { valid: false, message: 'Message must be under 2000 characters.' };
    }
    return { valid: true, message: '' };
  }

  function validateConsent(value, el) {
    if (!el.checked) {
      return { valid: false, message: 'Please confirm you agree to be contacted.' };
    }
    return { valid: true, message: '' };
  }

})();