/**
 * NovaFlow Landing Page — JavaScript
 * Makes buttons, menu, modal, and forms work.
 */

document.addEventListener("DOMContentLoaded", function () {
  var header = document.getElementById("header");
  var navToggle = document.getElementById("nav-toggle");
  var navMenu = document.getElementById("nav-menu");
  var modal = document.getElementById("modal");
  var modalSubtitle = document.getElementById("modal-subtitle");
  var modalMessage = document.getElementById("modal-message");
  var contactForm = document.getElementById("contact-form");
  var formMessage = document.getElementById("form-message");
  var signupForm = document.getElementById("signup-form");

  /* 1. Mobile hamburger menu */
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      var isOpen = navMenu.classList.toggle("nav__menu--open");
      navToggle.classList.toggle("nav__toggle--active");
      navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    });

    var navLinks = navMenu.querySelectorAll(".nav__link");
    for (var i = 0; i < navLinks.length; i++) {
      navLinks[i].addEventListener("click", closeMobileMenu);
    }
  }

  function closeMobileMenu() {
    navMenu.classList.remove("nav__menu--open");
    navToggle.classList.remove("nav__toggle--active");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open menu");
  }

  /* 2. Header shadow on scroll */
  window.addEventListener("scroll", function () {
    if (window.scrollY > 20) {
      header.classList.add("header--scrolled");
    } else {
      header.classList.remove("header--scrolled");
    }
  });

  /* 3. Smooth scroll buttons */
  var scrollButtons = document.querySelectorAll("[data-scroll]");
  for (var j = 0; j < scrollButtons.length; j++) {
    scrollButtons[j].addEventListener("click", function (event) {
      var targetSelector = event.currentTarget.getAttribute("data-scroll");
      var target = document.querySelector(targetSelector);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      closeMobileMenu();
    });
  }

  /* 4. Sign-up modal */
  var signupButtons = document.querySelectorAll('[data-action="signup"]');
  for (var k = 0; k < signupButtons.length; k++) {
    signupButtons[k].addEventListener("click", function (event) {
      var plan = event.currentTarget.getAttribute("data-plan");
      if (plan === "pro") {
        modalSubtitle.textContent = "Start your 14-day Pro trial — no credit card required.";
      } else if (plan === "starter") {
        modalSubtitle.textContent = "Create your free Starter account in seconds.";
      } else {
        modalSubtitle.textContent = "Start your free trial — no credit card required.";
      }
      openModal();
      closeMobileMenu();
    });
  }

  var contactButtons = document.querySelectorAll('[data-action="contact"]');
  for (var m = 0; m < contactButtons.length; m++) {
    contactButtons[m].addEventListener("click", function () {
      document.getElementById("modal-title").textContent = "Talk to our team";
      modalSubtitle.textContent = "Enterprise plans include dedicated support. We'll reach out within 24 hours.";
      openModal();
    });
  }

  var closeTriggers = document.querySelectorAll("[data-close-modal]");
  for (var n = 0; n < closeTriggers.length; n++) {
    closeTriggers[n].addEventListener("click", closeModal);
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && modal.classList.contains("modal--open")) {
      closeModal();
    }
  });

  function openModal() {
    modal.classList.add("modal--open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.classList.remove("modal--open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    modalMessage.textContent = "";
    document.getElementById("modal-title").textContent = "Create your account";
  }

  /* 5. Email subscribe form */
  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var emailInput = contactForm.querySelector('input[name="email"]');
      var email = emailInput.value.trim();
      if (!email || email.indexOf("@") === -1) {
        showFormMessage(formMessage, "Please enter a valid email address.", "error");
        return;
      }
      showFormMessage(formMessage, "Thanks! You're subscribed. 🎉", "success");
      contactForm.reset();
    });
  }

  /* 6. Sign-up form in modal */
  if (signupForm) {
    signupForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var nameInput = signupForm.querySelector('input[name="name"]');
      var emailInput = signupForm.querySelector('input[name="email"]');
      var name = nameInput.value.trim();
      var email = emailInput.value.trim();
      if (!name) {
        showFormMessage(modalMessage, "Please enter your name.", "error");
        return;
      }
      if (!email || email.indexOf("@") === -1) {
        showFormMessage(modalMessage, "Please enter a valid email.", "error");
        return;
      }
      showFormMessage(modalMessage, "Welcome, " + name + "! Your account is ready. 🚀", "success");
      signupForm.reset();
      setTimeout(function () { closeModal(); }, 2000);
    });
  }

  function showFormMessage(element, text, type) {
    element.textContent = text;
    element.className = type === "success" ? "cta__message--success" : "cta__message--error";
    if (element === modalMessage) {
      element.className = type === "success" ? "modal__message--success" : "";
      element.style.color = type === "error" ? "#f87171" : "";
    }
  }

  /* 7. Highlight active nav link on scroll */
  var sections = document.querySelectorAll("section[id]");
  var navLinkElements = document.querySelectorAll(".nav__link");
  window.addEventListener("scroll", function () {
    var scrollPosition = window.scrollY + 100;
    for (var s = 0; s < sections.length; s++) {
      var section = sections[s];
      var sectionTop = section.offsetTop;
      var sectionHeight = section.offsetHeight;
      var sectionId = section.getAttribute("id");
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        for (var l = 0; l < navLinkElements.length; l++) {
          navLinkElements[l].classList.remove("nav__link--active");
          if (navLinkElements[l].getAttribute("href") === "#" + sectionId) {
            navLinkElements[l].classList.add("nav__link--active");
          }
        }
      }
    }
  });
});