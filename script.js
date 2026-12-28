/* ==========================================================
   Kowsika S portfolio: behaviour
   Edit the CONTACT object below with the details from the resume.
   ========================================================== */
const CONTACT = {
  email: "kowsikasivakumar14@gmail.com",      // e.g. "kowsikasivakumar14@gmail.com" (copy from the resume)
  linkedin: "linkedin.com/in/kowsika-sivakumar-0a08b7292",   // e.g. " linkedin.com/in/kowsika-sivakumar-0a08b7292"
  github: "kowsikasivakumar14-droid"      // e.g. "kowsikasivakumar14-droid"
};

(function () {
  "use strict";

  /* ---------- Contact links ---------- */
  function setLink(id, href, label, placeholder) {
    var el = document.getElementById(id);
    if (!el) return;
    if (href) {
      el.href = href;
      el.textContent = label;
    } else {
      el.removeAttribute("href");
      el.textContent = placeholder;
      el.setAttribute("aria-disabled", "true");
    }
  }

  var email = CONTACT.email.trim();
  function normalizeUrl(value, base) {
    var cleaned = (value || "").trim();
    if (!cleaned) return "";
    if (/^https?:\/\//i.test(cleaned)) return cleaned;
    if (cleaned.indexOf("/") === 0) cleaned = cleaned.slice(1);
    return base + cleaned;
  }

  var linkedinUrl = normalizeUrl(CONTACT.linkedin, "https://");
  var githubUrl = normalizeUrl(CONTACT.github, "https://github.com/");
  setLink("email-link", email ? "mailto:" + email : "", email, "Add email in script.js");
  setLink("linkedin-link", linkedinUrl, linkedinUrl.replace(/^https?:\/\/(www\.)?/, ""), "Add LinkedIn URL in script.js");
  setLink("github-link", githubUrl, githubUrl.replace(/^https?:\/\/(www\.)?/, ""), "Add GitHub URL in script.js");

  var emailButton = document.getElementById("email-button");
  if (emailButton) {
    if (email) {
      var subject = encodeURIComponent("Internship opportunity for Kowsika S");
      emailButton.href = "mailto:" + email + "?subject=" + subject;
    } else {
      emailButton.addEventListener("click", function (e) {
        e.preventDefault();
        alert("Add your email address in script.js (CONTACT.email) to enable this button.");
      });
    }
  }

  /* ---------- Profile photo fallback ---------- */
  var photo = document.getElementById("profile-photo");
  if (photo) {
    var frame = photo.closest(".portrait-frame");
    var markLoaded = function () { frame.classList.add("has-photo"); };
    if (photo.complete && photo.naturalWidth > 0) {
      markLoaded();
    } else {
      photo.addEventListener("load", markLoaded);
    }
  }

  /* ---------- Mobile menu ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.getElementById("nav-menu");

  function setMenu(open) {
    if (!menu || !toggle) return;
    menu.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
  }

  if (toggle && menu) {
  toggle.addEventListener("click", function () {
    setMenu(toggle.getAttribute("aria-expanded") !== "true");
  });
  menu.addEventListener("click", function (e) {
    if (e.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && menu.classList.contains("open")) {
      setMenu(false);
      toggle.focus();
    }
  });
  document.addEventListener("click", function (e) {
    if (menu.classList.contains("open") && !e.target.closest(".nav")) setMenu(false);
  });
  }

  /* ---------- Active nav link on scroll ---------- */
  var links = menu ? Array.prototype.slice.call(menu.querySelectorAll("a")) : [];
  var sections = links
    .map(function (a) { return document.querySelector(a.getAttribute("href")); })
    .filter(Boolean);

  function setActive(id) {
    links.forEach(function (a) {
      var on = a.getAttribute("href") === "#" + id;
      a.classList.toggle("active", on);
      if (on) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
  }

  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
    sections.forEach(function (s) { observer.observe(s); });
  }

  /* ---------- Footer year ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
