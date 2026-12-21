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
})();
