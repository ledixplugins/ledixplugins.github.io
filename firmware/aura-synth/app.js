/* AURA Synth (firmware 1.2): revelação ao rolar e botão fixo de instalar. */
(function () {
  "use strict";
  var nodes = Array.prototype.slice.call(document.querySelectorAll(".rv"));
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("on"); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    nodes.forEach(function (n) { io.observe(n); });
  } else { nodes.forEach(function (n) { n.classList.add("on"); }); }
  var mob = document.getElementById("mobile-note");
  if (mob && !(navigator.requestMIDIAccess)) mob.hidden = false;
})();
