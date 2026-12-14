/* AMGL site interactions */
(function () {
  "use strict";

  /* ── Nav: hairline after scrolling ── */
  var nav = document.getElementById("siteNav");
  function onScroll() {
    nav.classList.toggle("scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ── Mobile menu ── */
  var burger = document.getElementById("navBurger");
  var links = document.getElementById("navLinks");
  function setMenu(open) {
    links.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", open ? "true" : "false");
  }
  if (burger && links) {
    burger.addEventListener("click", function () {
      setMenu(!links.classList.contains("open"));
    });
    links.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setMenu(false);
    });
  }

  /* ── Light theme only: clear a dark choice saved by the old toggle ── */
  try { localStorage.removeItem("amgl-theme"); } catch (e) {}

  /* ── Language toggle ── */
  var langBtn = document.getElementById("langToggle");
  if (langBtn) {
    langBtn.addEventListener("click", function () {
      var root = document.documentElement;
      var next = root.getAttribute("data-lang") === "ko" ? "en" : "ko";
      root.setAttribute("data-lang", next);
      root.setAttribute("lang", next);
      try { localStorage.setItem("amgl-lang", next); } catch (e) {}
    });
  }

  /* ── News: show more ── */
  var moreBtn = document.getElementById("newsMore");
  if (moreBtn) {
    moreBtn.addEventListener("click", function () {
      document.querySelectorAll("#news .news-more-hidden").forEach(function (el) {
        el.classList.remove("news-more-hidden");
      });
      moreBtn.style.display = "none";
    });
  }

  /* ── Publications filter ── */
  var bar = document.getElementById("pubsFilter");
  if (bar) {
    bar.addEventListener("click", function (e) {
      var btn = e.target.closest("button[data-filter]");
      if (!btn) return;
      bar.querySelectorAll("button").forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      var f = btn.getAttribute("data-filter");
      document.querySelectorAll(".pub-entry").forEach(function (el) {
        el.style.display = f === "all" || el.getAttribute("data-type") === f ? "" : "none";
      });
      document.querySelectorAll(".pub-year-block").forEach(function (blk) {
        var visible = blk.querySelectorAll(".pub-entry:not([style*='none'])").length;
        blk.style.display = visible ? "" : "none";
      });
    });
  }

})();
