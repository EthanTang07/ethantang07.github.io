/* Runs in <head> before paint so there's no light/dark flash.
   Theme: reader's OS setting -> dark if they have none. A manual pick from the
   toggle is remembered. Palette: Nebula, with ?palette= previews (see below). */
(function () {
  var root = document.documentElement;
  var THEME_KEY = "et-theme";
  var PALETTE_KEY = "et-palette";
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
    del: function (k) { try { localStorage.removeItem(k); } catch (e) {} }
  };

  // Nebula is the built-in palette. ?palette=glacier or ?palette=tidepool previews
  // an alternate on that page only (nothing is remembered).
  store.del(PALETTE_KEY);
  var requested = new URLSearchParams(location.search).get("palette");
  if (requested === "glacier" || requested === "tidepool") root.setAttribute("data-palette", requested);

  var lightQuery = window.matchMedia("(prefers-color-scheme: light)");
  function systemTheme() { return lightQuery.matches ? "light" : "dark"; }
  function apply(theme) { root.setAttribute("data-theme", theme); }

  apply(store.get(THEME_KEY) || systemTheme());

  if (lightQuery.addEventListener) {
    lightQuery.addEventListener("change", function () {
      if (!store.get(THEME_KEY)) apply(systemTheme());
    });
  }

  window.__toggleTheme = function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    // Picking the same thing the OS wants = go back to following the OS.
    if (next === systemTheme()) store.del(THEME_KEY);
    else store.set(THEME_KEY, next);
    apply(next);
    return next;
  };

  // Motion: "motion" turns on scroll reveals (js/main.js). "intro-play" plays the
  // homepage blueprint sweep once per visit. Both are skipped for readers
  // who ask their device for reduced motion.
  var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!calm) {
    root.classList.add("motion");
    if (root.hasAttribute("data-intro")) {
      var seen = null;
      try { seen = sessionStorage.getItem("et-intro"); } catch (e) {}
      if (!seen) {
        root.classList.add("intro-play");
        try { sessionStorage.setItem("et-intro", "1"); } catch (e) {}
      }
    }
  }
})();
