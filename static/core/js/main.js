document.addEventListener("DOMContentLoaded", function () {
  var navbar = document.getElementById("navbar");
  var hamburger = document.getElementById("hamburger");
  var navLinks = document.getElementById("navLinks");

  // Sticky navbar shadow on scroll
  function onScroll() {
    if (window.scrollY > 10) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  }
  window.addEventListener("scroll", onScroll);
  onScroll();

  // Mobile hamburger menu
  if (hamburger && navLinks) {
    hamburger.addEventListener("click", function () {
      hamburger.classList.toggle("open");
      navLinks.classList.toggle("open");
    });

    navLinks.querySelectorAll(".nav-link").forEach(function (link) {
      link.addEventListener("click", function () {
        hamburger.classList.remove("open");
        navLinks.classList.remove("open");
      });
    });
  }

  // Active nav link highlighting based on scroll position
  var sections = document.querySelectorAll("main section[id]");
  var links = document.querySelectorAll(".nav-link");

  function onSectionScroll() {
    var scrollPos = window.scrollY + 120;
    sections.forEach(function (section) {
      if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
        links.forEach(function (link) {
          link.classList.toggle("active", link.getAttribute("href").endsWith("#" + section.id));
        });
      }
    });
  }
  window.addEventListener("scroll", onSectionScroll);
  onSectionScroll();

  // Fade-in on scroll
  var fadeEls = document.querySelectorAll(".fade-in");
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    fadeEls.forEach(function (el) { observer.observe(el); });
  } else {
    fadeEls.forEach(function (el) { el.classList.add("visible"); });
  }
});


// --- Static-site contact form handoff -------------------------------------
// This site is exported to a static host with no backend. The Django
// version POSTs to a view that saves the message to the database and emails
// it via the Resend API (see core/views.py); neither is possible here, so
// submitting hands off to the visitor's own email client instead. The
// <form> keeps a native mailto: action/enctype as a no-JS fallback. See
// STATIC_LIMITATIONS.md for details.
document.addEventListener("DOMContentLoaded", function () {
  var form = document.getElementById("contactForm");
  if (!form) return;

  var RECIPIENT = "muhammadfaizanurrahman.08@gmail.com";

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    var name = form.querySelector('[name="name"]').value.trim();
    var email = form.querySelector('[name="email"]').value.trim();
    var subject = form.querySelector('[name="subject"]').value.trim();
    var message = form.querySelector('[name="message"]').value.trim();

    var mailSubject = "Portfolio contact: " + (subject || "New message");
    var mailBody = "From: " + name + " <" + email + ">\n\n" + message;

    var mailtoUrl =
      "mailto:" + RECIPIENT +
      "?subject=" + encodeURIComponent(mailSubject) +
      "&body=" + encodeURIComponent(mailBody);

    showFormMessage(
      "success",
      "Thanks for reaching out! Your email app should now open with your message pre-filled \u2014 hit send there to reach me."
    );
    window.location.href = mailtoUrl;
  });

  function showFormMessage(type, text) {
    var existing = form.parentElement.querySelector(".alert");
    if (existing) existing.remove();

    var alertEl = document.createElement("div");
    alertEl.className = "alert alert-" + type;
    alertEl.textContent = text;
    form.parentElement.insertBefore(alertEl, form);
  }
});
