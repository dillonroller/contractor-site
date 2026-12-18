// Small, dependency-free behaviour for the site.
(function () {
  // Footer year
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  // Hide anything that still holds a [placeholder] (fake stats, sample quotes) or a dead "#" link,
  // so nothing made-up shows. It reappears on its own once real content is filled in.
  function isPlaceholder(el) {
    return el.textContent.indexOf("[") !== -1 || el.getAttribute("href") === "#";
  }
  document.querySelectorAll("[data-auto-hide]").forEach(function (el) {
    if (isPlaceholder(el)) el.hidden = true;
  });
  document.querySelectorAll("[data-auto-hide-children]").forEach(function (box) {
    var kids = Array.prototype.slice.call(box.children), shown = 0;
    kids.forEach(function (k) { if (isPlaceholder(k)) k.hidden = true; else shown++; });
    if (!shown) box.hidden = true;
  });

  // Logo goes to the very top (the header is fixed, so a plain #top link doesn't scroll)
  document.querySelectorAll('a.logo[href="#top"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      if (history.replaceState) history.replaceState(null, "", location.pathname + location.search);
    });
  });

  // Header: solid background after scrolling, mobile menu toggle
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  function onScroll() { header.classList.toggle("scrolled", window.scrollY > 40); }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  function setMenu(open) {
    header.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open);
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  toggle.addEventListener("click", function () { setMenu(!header.classList.contains("open")); });
  document.querySelectorAll(".nav a").forEach(function (a) {
    a.addEventListener("click", function () { setMenu(false); });
  });

  // Gallery: each card opens a slideshow of that project's photos
  var box = document.querySelector(".lightbox");
  var links = Array.prototype.slice.call(document.querySelectorAll(".gallery a"));
  if (!box || !box.showModal || !links.length) return; // falls back to opening the cover photo directly
  var img = box.querySelector("img");
  var cap = box.querySelector("figcaption");
  var strip = box.querySelector(".lb-thumbs");
  var photos = [], thumbs = [], title = "", i = 0;

  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function show(n) {
    i = (n + photos.length) % photos.length;
    img.src = photos[i];
    cap.innerHTML = title + ' <span class="lb-count">' + (i + 1) + " / " + photos.length + "</span>";
    if (photos.length > 1) new Image().src = photos[(i + 1) % photos.length]; // preload next
    if (strip) {
      Array.prototype.forEach.call(strip.children, function (b, k) {
        b.classList.toggle("on", k === i);
        if (k === i) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current");
      });
      var cur = strip.children[i];
      if (cur) strip.scrollTo({ left: cur.offsetLeft - strip.clientWidth / 2 + cur.clientWidth / 2, behavior: "smooth" });
    }
  }
  function buildStrip() {
    if (!strip) return;
    strip.innerHTML = "";
    if (photos.length < 2) return;
    thumbs.forEach(function (src, k) {
      var b = document.createElement("button");
      b.type = "button";
      b.setAttribute("aria-label", "Photo " + (k + 1) + " of " + photos.length);
      var t = document.createElement("img");
      t.src = src; t.alt = ""; t.width = 80; t.height = 60; t.loading = "lazy";
      b.appendChild(t);
      b.addEventListener("click", function () { show(k); });
      strip.appendChild(b);
    });
  }
  links.forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      var set = a.dataset.set, count = parseInt(a.dataset.count, 10) || 1;
      photos = []; thumbs = [];
      for (var k = 1; k <= count; k++) {
        photos.push(set ? "images/projects/" + set + "/" + pad(k) + ".jpg" : a.href);
        thumbs.push(set ? "images/projects/" + set + "/thumbs/" + pad(k) + ".jpg" : a.href);
      }
      title = a.querySelector(".caption").innerHTML;
      img.alt = a.querySelector("img").alt;
      box.classList.toggle("single", photos.length < 2);
      buildStrip();
      show(0); box.showModal();
    });
  });
  // "Where we build" cards open that market's slideshow
  document.querySelectorAll("[data-open]").forEach(function (m) {
    m.addEventListener("click", function (e) {
      var card = document.querySelector('.gallery a[data-set="' + m.dataset.open + '"]');
      if (card) { e.preventDefault(); card.click(); }
    });
  });
  box.querySelector(".lb-close").addEventListener("click", function () { box.close(); });
  box.querySelector(".lb-prev").addEventListener("click", function () { show(i - 1); });
  box.querySelector(".lb-next").addEventListener("click", function () { show(i + 1); });
  box.addEventListener("click", function (e) { if (e.target === box) box.close(); });
  box.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") show(i - 1);
    if (e.key === "ArrowRight") show(i + 1);
  });
  // swipe on phones
  var sx = null;
  box.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
  box.addEventListener("touchend", function (e) {
    if (sx === null) return;
    var dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 50) show(i + (dx < 0 ? 1 : -1));
    sx = null;
  });
})();
