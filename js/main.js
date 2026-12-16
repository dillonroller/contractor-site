// Small, dependency-free behaviour for the site.
(function () {
  // Footer year
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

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

  // Gallery lightbox
  var box = document.querySelector(".lightbox");
  var links = Array.prototype.slice.call(document.querySelectorAll(".gallery a"));
  if (!box || !box.showModal || !links.length) return; // falls back to opening the image directly
  var img = box.querySelector("img");
  var cap = box.querySelector("figcaption");
  var i = 0;

  function show(n) {
    i = (n + links.length) % links.length;
    var a = links[i];
    img.src = a.dataset.full || a.href;
    img.alt = a.querySelector("img").alt;
    cap.innerHTML = a.querySelector(".caption").innerHTML;
    // preload the next one
    new Image().src = links[(i + 1) % links.length].dataset.full;
  }
  links.forEach(function (a, n) {
    a.addEventListener("click", function (e) { e.preventDefault(); show(n); box.showModal(); });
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
