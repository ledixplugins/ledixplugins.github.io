/* Fileira dos timbres na página principal: setas e barra de posição. O som e as ondas são de timbres/demos.js */
(function () {
  "use strict";
  var row = document.getElementById("hear-row"), bar = document.querySelector(".hear-bar i"), go = document.querySelectorAll(".hear-go");
  if (!row || !bar) return;
  var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches, raf = 0;
  function show() {
    raf = 0;
    var max = row.scrollWidth - row.clientWidth, x = row.scrollLeft, w = row.clientWidth / row.scrollWidth;
    bar.style.width = w * 100 + "%";
    bar.style.left = (max > 0 ? x / max : 0) * (1 - w) * 100 + "%";
    go[0].disabled = x < 4;
    go[1].disabled = x > max - 4;
  }
  function ask() { if (!raf) raf = requestAnimationFrame(show); }
  Array.prototype.forEach.call(go, function (b) {
    b.addEventListener("click", function () {
      var c = row.querySelector(".tc"), step = c.offsetWidth + 16, n = Math.max(1, Math.floor((row.clientWidth + 16) / step));
      row.scrollBy({ left: +b.getAttribute("data-go") * n * step, behavior: calm ? "auto" : "smooth" });
    });
  });
  row.addEventListener("scroll", ask, { passive: true });
  window.addEventListener("resize", ask);
  show();
})();
