/* Shared behaviour for every page:
   - theme toggle button
   - photo placeholders: if a photo file isn't there yet, try other extensions,
     then show a dashed "drop it here" box with the expected file path
   - moon + flying bike pixel art in the footer */

(function () {
  /* ---------- Theme toggle ---------- */
  var toggle = document.querySelector(".theme-toggle");
  function labelToggle() {
    if (!toggle) return;
    var theme = document.documentElement.getAttribute("data-theme");
    toggle.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
  }
  if (toggle) {
    labelToggle();
    toggle.addEventListener("click", function () { window.__toggleTheme(); labelToggle(); });
  }

  /* ---------- Photo placeholders ---------- */
  var EXTS = ["jpg", "jpeg", "png", "webp", "JPG", "PNG"];

  function placeholderFor(img) {
    var box = document.createElement("div");
    box.className = "placeholder" + (img.className ? " " + img.className : "");
    box.setAttribute("role", "img");
    box.setAttribute("aria-label", img.getAttribute("alt") || "Photo coming soon");
    var label = document.createElement("span");
    label.className = "placeholder__label";
    var title = document.createElement("b");
    title.textContent = img.dataset.ph || "Photo coming soon";
    label.appendChild(title);
    if (img.dataset.showPath !== "false") {
      var path = (img.dataset.original || img.getAttribute("src")).replace(/^(\.\.\/)+/, "");
      label.appendChild(document.createTextNode(path));
    }
    box.appendChild(label);
    return box;
  }

  function onFail(img) {
    if (!img.dataset.cands) {
      var src = img.getAttribute("src") || "";
      var m = src.match(/^(.*)\.([a-zA-Z]+)$/);
      var cands = [src];
      if (m) EXTS.forEach(function (e) { var s = m[1] + "." + e; if (cands.indexOf(s) < 0) cands.push(s); });
      img.dataset.cands = JSON.stringify(cands);
      img.dataset.original = src;
      img.dataset.i = "0";
    }
    var list = JSON.parse(img.dataset.cands);
    var i = Number(img.dataset.i) + 1;
    if (i < list.length) { img.dataset.i = String(i); img.src = list[i]; return; }
    img.replaceWith(placeholderFor(img));
  }

  window.watchImg = function (img) {
    img.addEventListener("error", function () { onFail(img); });
    if (img.complete && img.naturalWidth === 0) onFail(img);
  };
  document.querySelectorAll("img[data-ph]").forEach(window.watchImg);

  /* ---------- Moon + flying bike (pixel art) ---------- */
  var art = document.getElementById("moonbike-art");
  if (art) {
    var NS = "http://www.w3.org/2000/svg";
    var SIZE = 26, C = 12.5, R = 12.6;
    var moon = document.createElementNS(NS, "g");
    var craters = { "8,7": 1, "9,7": 1, "8,8": 1, "17,15": 1, "18,15": 1, "18,16": 1, "6,16": 1, "14,4": 1 };
    for (var y = 0; y < SIZE; y++) {
      for (var x = 0; x < SIZE; x++) {
        var d = Math.hypot(x + 0.5 - C - 0.5, y + 0.5 - C - 0.5);
        if (d <= R) {
          var r = document.createElementNS(NS, "rect");
          r.setAttribute("x", x); r.setAttribute("y", y);
          r.setAttribute("width", 1.02); r.setAttribute("height", 1.02);
          var edge = d > R - 1.3;
          r.style.fill = craters[x + "," + y] ? "var(--moon-crater)" : edge ? "var(--moon-edge)" : "var(--moon)";
          moon.appendChild(r);
        }
      }
    }
    art.appendChild(moon);

    // Bike silhouette, hand-drawn pixel map (# = filled). Edit freely.
    var BIKE = [
      "........##..........",
      ".......####.........",
      "........##......###.",
      "........###....#####",
      "........######.#####",
      ".......###....######",
      ".......###....######",
      "......##############",
      "..###...#.#..#.###..",
      ".#...#..#.#.#.##..#.",
      "#.....#..###.#..#..#",
      "#..#######...#..#..#",
      "#.....#......#.....#",
      ".#...#........#...#.",
      "..###..........###.."
    ];
    var px = {};
    BIKE.forEach(function (row, y) {
      for (var x = 0; x < row.length; x++) if (row[x] === "#") px[x + "," + y] = 1;
    });

    // Only show the silhouette where it crosses the moon.
    var defs = document.createElementNS(NS, "defs");
    var clip = document.createElementNS(NS, "clipPath");
    clip.setAttribute("id", "moon-clip");
    var circle = document.createElementNS(NS, "circle");
    circle.setAttribute("cx", 13); circle.setAttribute("cy", 13); circle.setAttribute("r", 13);
    clip.appendChild(circle); defs.appendChild(clip); art.appendChild(defs);
    var clipped = document.createElementNS(NS, "g");
    clipped.setAttribute("clip-path", "url(#moon-clip)");
    art.appendChild(clipped);

    var bike = document.createElementNS(NS, "g");
    bike.setAttribute("class", "moonbike__bike");
    Object.keys(px).forEach(function (k) {
      var p = k.split(",");
      var r = document.createElementNS(NS, "rect");
      r.setAttribute("x", Number(p[0]) + 3); r.setAttribute("y", Number(p[1]) + 6);
      r.setAttribute("width", 1.02); r.setAttribute("height", 1.02);
      r.style.fill = "var(--silhouette)";
      bike.appendChild(r);
    });
    clipped.appendChild(bike);
  }

  var year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- "TANG" drawn like a pen stroke (homepage intro) ----------
     The letter outlines below come from the headline font (Big Shoulders
     Display 900). They trace over the real text, then the real text takes
     over. If anything is missing, the text just shows normally. */
  var GLYPHS = {
    T: ["M269 0V1336H12V1600H826V1336H569V0Z"],
    A: ["M20 0 242 1600H714L936 0H628L594 334H362L328 0Z", "M390 598H566L530 952L506 1336H450L426 952Z"],
    N: ["M80 0V1600H514L634 1090L744 264H796L740 914L716 1600H1006V0H550L430 524L348 1338H292L344 614L370 0Z"],
    G: ["M498 -20Q347 -20 256 20Q165 61 123 150Q81 238 76 382Q73 466 72 574Q70 681 70 795Q70 909 72 1015Q73 1121 76 1202Q82 1354 126 1446Q169 1538 260 1579Q350 1620 498 1620Q708 1620 804 1528Q901 1435 914 1220Q917 1174 917 1110Q917 1047 914 1000H614Q617 1056 617 1138Q617 1221 614 1276Q611 1324 581 1350Q551 1376 498 1376Q440 1376 410 1350Q379 1324 376 1276Q370 1171 367 1050Q364 928 364 801Q364 674 367 552Q370 431 376 326Q379 277 410 250Q440 224 498 224Q555 224 590 250Q624 277 628 326Q630 349 630 386Q631 424 630 462Q630 499 628 522H518V782H920Q925 691 924 582Q923 474 918 382Q908 166 810 73Q713 -20 498 -20Z"]
  };
  var UNITS = 2000, ASCENT = 1968;

  function drawName(el) {
    var text = el.firstChild, word = text.textContent;
    var style = getComputedStyle(el);
    var scale = parseFloat(style.fontSize) / UNITS;
    var pen = parseFloat(style.webkitTextStrokeWidth) / scale;
    var home = el.getBoundingClientRect();
    var svgNS = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("class", "hero__trace");
    svg.setAttribute("aria-hidden", "true");
    var done = [];
    for (var i = 0; i < word.length; i++) {
      var range = document.createRange();
      range.setStart(text, i); range.setEnd(text, i + 1);
      var box = range.getBoundingClientRect();
      var x = box.left - home.left, y = box.top - home.top + ASCENT * scale;
      GLYPHS[word[i].toUpperCase()].forEach(function (d) {
        var path = document.createElementNS(svgNS, "path");
        path.setAttribute("d", d);
        path.setAttribute("transform", "translate(" + x + " " + y + ") scale(" + scale + " " + -scale + ")");
        path.setAttribute("stroke-width", pen);
        svg.appendChild(path);
        var len = Math.ceil(path.getTotalLength ? path.getTotalLength() : 9000) + 2;
        path.style.strokeDasharray = len + " " + len;
        done.push(path.animate(
          [{ strokeDashoffset: len }, { strokeDashoffset: 0 }],
          { duration: 1300, delay: 450 + i * 170, easing: "cubic-bezier(0.65, 0, 0.35, 1)", fill: "both" }
        ).finished);
      });
    }
    el.appendChild(svg);
    return Promise.all(done).then(function () { return svg; });
  }

  var outline = document.querySelector(".intro-play .hero__name .outline");
  if (outline && outline.animate && document.fonts) {
    outline.classList.add("is-tracing");
    var finish = function (svg) {
      outline.classList.remove("is-tracing");
      if (svg && svg.remove) svg.remove();
    };
    // Wait for the headline font so the outlines line up, but not for long.
    Promise.race([
      document.fonts.load('900 100px "Big Shoulders Display"', "TANG"),
      new Promise(function (ok) { setTimeout(function () { ok([]); }, 1500); })
    ]).then(function (faces) { return faces.length ? drawName(outline) : null; }).then(finish, finish);
  }

  /* ---------- Movies: play only while on screen ----------
     Readers who ask for reduced motion get the still frame and a play button. */
  var movies = document.querySelectorAll("video[data-autoplay]");
  if (movies.length && "IntersectionObserver" in window && document.documentElement.classList.contains("motion")) {
    var watcher = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { var p = e.target.play(); if (p) p.catch(function () {}); }
        else e.target.pause();
      });
    }, { threshold: 0.35 });
    movies.forEach(function (v) { watcher.observe(v); });
  }

  /* ---------- Scroll reveals ----------
     Blocks fade up as they scroll into view. Hidden only while <html> has the
     "motion" class (set in theme.js, off for reduced-motion readers). Runs after
     every script so the gallery cards and coursework rows already exist. */
  document.addEventListener("DOMContentLoaded", function () {
    var root = document.documentElement;
    if (!root.classList.contains("motion")) return;
    var targets = document.querySelectorAll([
      ".section-head", ".gallery__stage", ".gallery__controls", ".gallery__hint",
      ".bom__header", ".bom__group", ".bom__caption",
      ".contact__grid",
      ".case__head", ".case__specs", ".prose > *", ".fig", ".fig-row", ".spec-table", ".case__next"
    ].join(","));
    if (!("IntersectionObserver" in window)) return;

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add("is-in");
        io.unobserve(e.target);
      });
    }, { threshold: 0.1 });

    targets.forEach(function (el) {
      if (el.closest(".fig-row") && el.classList.contains("fig")) return; // the row reveals as one
      el.setAttribute("data-reveal", "");
      io.observe(el);
    });
  });
})();
