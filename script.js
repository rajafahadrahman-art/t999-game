/**
 * RC777 Game - minimal site script
 * Mobile menu · active nav · back-to-top · smooth helpers
 */
(function () {
  "use strict";

  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".main-nav");
  var backTop = document.querySelector(".back-top");

  /* Mobile menu toggle */
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });

    /* Close menu when a link is tapped */
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open menu");
      });
    });

    /* Close on outside click */
    document.addEventListener("click", function (e) {
      if (!header.contains(e.target) && nav.classList.contains("open")) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open menu");
      }
    });
  }

  /* Active menu state from current path */
  var path = window.location.pathname.split("/").pop() || "index.html";
  if (path === "" || path === "/") path = "index.html";

  document.querySelectorAll(".main-nav a[data-page]").forEach(function (link) {
    if (link.getAttribute("data-page") === path) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    }
  });

  /* Back to top */
  if (backTop) {
    var onScroll = function () {
      if (window.scrollY > 400) {
        backTop.classList.add("visible");
      } else {
        backTop.classList.remove("visible");
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    backTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* Contact form: prevent fake submit, show note */
  var form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var note = document.getElementById("form-status");
      if (note) {
        note.textContent =
          "This is a static informational site. Please email us using the address listed on this page.";
        note.hidden = false;
      }
    });
  }
})();
