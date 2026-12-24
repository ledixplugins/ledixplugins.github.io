/* AURA Keys (firmware): o SMK-37 Pro em 3D toca sozinho, num vídeo de 12 s em ciclo e sem som. A tela ampliada atrás dele
   mostra as páginas reais do firmware, e a legenda acompanha o que aparece. Tocar no teclado pausa ou continua
   (na página inicial ele é um link).
   Sem JavaScript, ou com movimento reduzido, fica a imagem parada. © 2026 Ledix Plugins. */
(function () {
  "use strict";
  var v = document.getElementById("kbd3d"), cap = document.getElementById("kbd-cap");
  if (!v) return;
  var EN = document.documentElement.lang === "en";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var px = v.clientWidth * (window.devicePixelRatio || 1);
  var file = "/firmware/aura-keys/video/teclado-3d-" + (px > 860 && window.innerWidth >= 700 ? 1440 : 800) + ".mp4?v=1";

  /* [segundo em que começa, legenda] */
  var steps = EN ? [[0, "SCALE · the three oscillators"], [2.2, "SCALE again · the mixer"], [4.2, "K8 · filter cutoff, direct"],
      [7.7, "CHORD · the envelopes"], [9.6, "EFX · reverb, delay, chorus and drive"], [11.5, "SCALE · the three oscillators"]]
    : [[0, "SCALE · os três osciladores"], [2.2, "SCALE de novo · o mixer"], [4.2, "K8 · cutoff do filtro, direto"],
      [7.7, "CHORD · os contornos"], [9.6, "EFX · reverb, delay, chorus e drive"], [11.5, "SCALE · os três osciladores"]];
  var said = "";
  function say() {
    var t = v.currentTime, s = steps[0][1];
    for (var i = 0; i < steps.length; i++) if (t >= steps[i][0]) s = steps[i][1];
    if (s === said || !cap) return;
    said = s; cap.style.opacity = "0";
    setTimeout(function () { cap.textContent = said; cap.style.opacity = "1"; }, 200);
  }
  v.addEventListener("timeupdate", say);

  var paused = reduced, visible = !document.hidden, onScreen = false;
  function sync() {
    if (!paused && visible && onScreen) {
      if (!v.src) v.src = file;
      v.muted = true;
      var p = v.play(); if (p && p.catch) p.catch(function () {});   /* bloqueado pelo aparelho: fica a imagem */
    } else v.pause();
  }
  if (!v.closest("a")) v.addEventListener("click", function () { paused = !v.paused; sync(); });
  document.addEventListener("visibilitychange", function () { visible = !document.hidden; sync(); });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (e) { onScreen = e[0].isIntersecting; sync(); }, { threshold: 0.05 }).observe(v);
  } else { onScreen = true; sync(); }
})();
