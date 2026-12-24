/* AURA Keys: four sound demos on the main page. One audio element; nothing loads before the first tap */
(function () {
  var bs = document.querySelectorAll("[data-hear]"), a = null, cur = null;
  function off() { if (cur) { cur.setAttribute("aria-pressed", "false"); cur.style.setProperty("--p", 0); } cur = null; }
  bs.forEach(function (b) {
    b.addEventListener("click", function () {
      if (!a) {
        a = new Audio();
        a.addEventListener("timeupdate", function () { if (cur && a.duration) cur.style.setProperty("--p", a.currentTime / a.duration); });
        a.addEventListener("ended", off);
      }
      if (cur === b) { a.pause(); off(); return; }
      off(); cur = b; b.setAttribute("aria-pressed", "true");
      a.src = "/firmware/aura-keys/timbres/audio/" + b.getAttribute("data-hear") + ".mp3?v=4";
      var p = a.play(); if (p) p.catch(function () { if (cur === b && a.paused) off(); });
    });
  });
})();
