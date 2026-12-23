/* Curved rotating galleries. Card content lives in js/data.js.
   Markup per gallery: <section data-gallery="experience|projects"> with a
   .gallery__stage > .gallery__ring, and buttons [data-prev] [data-play] [data-next].
   Starts paused; the play button turns on slow auto-rotation. */

(function () {
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var touchOnly = window.matchMedia("(hover: none)").matches;
  var SOURCES = { experience: window.EXPERIENCE, projects: window.PROJECTS };

  document.querySelectorAll("[data-gallery]").forEach(function (section) {
    var data = SOURCES[section.getAttribute("data-gallery")];
    if (data && data.length) initGallery(section, data);
  });

  function buildCard(p, isCopy, eager, isProject) {
    var el = document.createElement(p.href ? "a" : "div");
    el.className = "card";
    el.style.setProperty("--accent", "var(--" + (p.accent || "blue") + ")");
    if (p.href) { el.href = p.href; el.setAttribute("draggable", "false"); }
    else { el.setAttribute("tabindex", "0"); el.setAttribute("role", "group"); el.setAttribute("aria-label", p.title); }
    // Copies fill out the loop. Screen readers and Tab skip them, but the mouse must
    // still work on them, so don't make them inert (that turns off hover and clicks).
    if (isCopy) { el.setAttribute("aria-hidden", "true"); el.setAttribute("tabindex", "-1"); }

    var cover = document.createElement("div");
    cover.className = "card__cover";

    var info = document.createElement("div");
    info.className = "card__info";
    if (p.kicker) {
      var k = document.createElement("span");
      k.className = "card__kicker mono";
      k.textContent = p.kicker;
      info.appendChild(k);
    }
    var blurb = document.createElement("p");
    blurb.textContent = p.blurb || "";
    info.appendChild(blurb);
    if (p.href || isProject) {
      var more = document.createElement("span");
      more.className = "card__more mono";
      more.textContent = p.href ? "Read more →" : "Write-up coming soon";
      info.appendChild(more);
    }

    var img = document.createElement("img");
    img.className = "card__media";
    img.src = p.cover;
    img.alt = "";                       // the title + blurb carry the meaning
    img.loading = eager ? "eager" : "lazy";
    img.setAttribute("draggable", "false");
    img.dataset.ph = p.title;
    img.dataset.showPath = "false";

    cover.appendChild(info);
    cover.appendChild(img);
    if (p.credit) {
      var credit = document.createElement("span");
      credit.className = "card__credit mono";
      credit.textContent = p.credit;
      cover.appendChild(credit);
    }

    var meta = document.createElement("div");
    meta.className = "card__meta";
    var title = document.createElement("span");
    title.className = "card__title";
    title.textContent = p.title;
    var tags = document.createElement("span");
    tags.className = "card__tags";
    var tagList = p.tags || [];
    tagList.forEach(function (t) {
      var s = document.createElement("span");
      s.className = "tag" + (t === "Soon" ? " tag--soon" : "");
      s.textContent = t;
      tags.appendChild(s);
    });
    meta.appendChild(title);
    meta.appendChild(tags);

    el.appendChild(cover);
    el.appendChild(meta);
    window.watchImg && window.watchImg(img);
    return el;
  }

  function initGallery(section, data) {
    var stage = section.querySelector(".gallery__stage");
    var ring = section.querySelector(".gallery__ring");
    var prevBtn = section.querySelector("[data-prev]");
    var nextBtn = section.querySelector("[data-next]");
    var playBtn = section.querySelector("[data-play]");
    var isProject = section.getAttribute("data-gallery") === "projects";
    var hint = section.querySelector(".gallery__hint");
    if (touchOnly && hint) hint.textContent = "Tap a card for the story · swipe to browse";

    // Loop so there are always cards on both sides of the centre one.
    var loop = data.length >= 3;
    var items = data.slice();
    if (loop) while (items.length < 10) items = items.concat(data);

    var cards = items.map(function (p, i) {
      var el = buildCard(p, i >= data.length, i < 3, isProject);
      ring.appendChild(el);
      return el;
    });

    var N = cards.length;
    var STEP = 30 * Math.PI / 180;
    var VISIBLE = 2.6;
    var W = 0, R = 0;

    function measure() {
      W = cards[0].offsetWidth;
      R = (W * 1.12) / (2 * Math.sin(STEP / 2));
      stage.style.perspective = (R * 1.9) + "px";
    }
    function offsetOf(i, at) {
      if (!loop) return i - at;
      var d = ((i - at) % N + N) % N;
      if (d > N / 2) d -= N;
      return d;
    }
    function clamp(v) { return loop ? v : Math.max(0, Math.min(N - 1, v)); }

    var pos = 0, vel = 0, target = null;
    var playing = false, hovering = false, focused = false, onScreen = true;
    var AUTO = 1 / 5200;
    var dragging = false, pointerId = null, startX = 0, startPos = 0, lastX = 0, lastT = 0, suppressClick = false;

    function layout() {
      for (var i = 0; i < N; i++) {
        var d = offsetOf(i, pos), a = Math.abs(d), el = cards[i];
        if (a > VISIBLE + 0.4) { el.style.visibility = "hidden"; continue; }
        el.style.visibility = "visible";
        el.style.transform = "translateZ(" + R + "px) rotateY(" + (-d * STEP) + "rad) translateZ(" + (-R) + "px)";
        el.style.opacity = a < VISIBLE - 0.6 ? 1 : Math.max(0, VISIBLE + 0.4 - a);
      }
      if (!loop) {
        var t = target !== null ? target : pos;
        prevBtn.disabled = t <= 0.01;
        nextBtn.disabled = t >= N - 1.01;
      }
    }

    var last = performance.now();
    function frame(now) {
      var dt = Math.min(64, now - last);
      last = now;
      if (!dragging) {
        if (target !== null) {
          pos += (target - pos) * Math.min(1, dt * 0.009);
          if (Math.abs(target - pos) < 0.0015) { pos = target; target = null; }
        } else if (Math.abs(vel) > 0.00003) {
          pos = clamp(pos + vel * dt);
          vel *= Math.pow(0.93, dt / 16);
        } else if (playing && !hovering && !focused && onScreen) {
          pos += AUTO * dt;
          if (!loop && pos >= N - 1) { pos = N - 1; setPlaying(false); }
        }
      }
      if (onScreen) layout();
      requestAnimationFrame(frame);
    }

    function go(delta) {
      vel = 0;
      var base = target !== null ? target : Math.round(pos);
      target = clamp(base + delta);
    }

    function setPlaying(p) {
      playing = p;
      playBtn.setAttribute("data-playing", p ? "true" : "false");
      playBtn.setAttribute("aria-label", p ? "Pause rotation" : "Play rotation");
    }
    setPlaying(false);
    if (reduceMotion) playBtn.hidden = true;

    prevBtn.addEventListener("click", function () { go(-1); });
    nextBtn.addEventListener("click", function () { go(1); });
    playBtn.addEventListener("click", function () {
      if (!playing && !loop && pos >= N - 1.01) { target = 0; }  // restart from the first card
      setPlaying(!playing);
    });

    stage.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { go(1); e.preventDefault(); }
      if (e.key === "ArrowLeft") { go(-1); e.preventDefault(); }
    });
    stage.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") hovering = true; });
    stage.addEventListener("pointerleave", function () { hovering = false; });
    stage.addEventListener("focusin", function (e) {
      focused = true;
      var i = cards.indexOf(e.target);
      if (i >= 0) { vel = 0; target = clamp(pos + offsetOf(i, pos)); }
    });
    stage.addEventListener("focusout", function () { focused = false; });

    /* Drag / swipe */
    stage.addEventListener("pointerdown", function (e) {
      if (e.button !== 0) return;
      pointerId = e.pointerId;
      startX = lastX = e.clientX;
      lastT = performance.now();
      startPos = pos;
      target = null; vel = 0;
    });
    stage.addEventListener("pointermove", function (e) {
      if (e.pointerId !== pointerId) return;
      var dx = e.clientX - startX;
      if (!dragging && Math.abs(dx) > 6) {
        dragging = true;
        stage.classList.add("is-dragging");
        stage.setPointerCapture(pointerId);
      }
      if (dragging) {
        var now = performance.now(), unit = W * 1.12;
        var p = startPos - dx / unit;
        // a little rubber-band past the ends of a non-looping gallery
        if (!loop && p < 0) p = p * 0.3;
        if (!loop && p > N - 1) p = N - 1 + (p - (N - 1)) * 0.3;
        pos = p;
        vel = -(e.clientX - lastX) / unit / Math.max(1, now - lastT);
        lastX = e.clientX; lastT = now;
      }
    });
    function endDrag(e) {
      if (e.pointerId !== pointerId) return;
      if (dragging) {
        suppressClick = true;
        setTimeout(function () { suppressClick = false; }, 0);
        target = clamp(Math.round(pos + vel * 260));
        vel = 0;
      }
      dragging = false;
      pointerId = null;
      stage.classList.remove("is-dragging");
    }
    stage.addEventListener("pointerup", endDrag);
    stage.addEventListener("pointercancel", endDrag);

    stage.addEventListener("click", function (e) {
      if (suppressClick) { e.preventDefault(); e.stopPropagation(); return; }
      var card = e.target.closest(".card");
      if (!card) return;
      // Touch screens can't hover: first tap shows the blurb, second tap opens the page.
      if (touchOnly || !card.href) {
        if (!card.classList.contains("is-revealed")) {
          e.preventDefault();
          cards.forEach(function (c) { c.classList.remove("is-revealed"); });
          card.classList.add("is-revealed");
          var i = cards.indexOf(card);
          target = clamp(pos + offsetOf(i, pos));
        } else if (!card.href) {
          card.classList.remove("is-revealed");
        }
      }
    }, true);

    var wheelTimer = null;
    stage.addEventListener("wheel", function (e) {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      target = null; vel = 0;
      pos = clamp(pos + e.deltaX / (W * 1.12));
      clearTimeout(wheelTimer);
      wheelTimer = setTimeout(function () { target = clamp(Math.round(pos)); }, 140);
    }, { passive: false });

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) { onScreen = entries[0].isIntersecting; }).observe(stage);
    }
    var resizeTimer;
    window.addEventListener("resize", function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () { measure(); layout(); }, 100);
    });

    measure();
    layout();
    requestAnimationFrame(frame);
  }
})();
