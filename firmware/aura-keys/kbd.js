/* AURA Keys (firmware): a foto do SMK-37 Pro "toca" sozinha. A tela (e a ampliação ao lado) mostra as páginas reais do
   AURA Keys, o knob que mexe nelas acende, os pads mostram o preset (azul, o atual em branco) e as teclas tocam uma frase.
   Sem JavaScript, ou com movimento reduzido, fica parado na tela de abertura. © 2026 Ledix Plugins. */
(function () {
  "use strict";
  var svg = document.querySelector(".kbd");
  if (!svg) return;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (id) { return document.getElementById(id); };
  var cap = $("kbd-cap");
  var imgs = [svg.querySelector(".kb-s0"), svg.querySelector(".kb-s1")], zoom = [svg.querySelector(".kb-z0"), svg.querySelector(".kb-z1")], front = 0;
  var preset = 0;                                    /* 000 WORSHIP SUB, o preset das telas */
  function pads() {
    for (var i = 0; i < 16; i++) { var p = $("kb-p" + i); p.classList.toggle("cur", i === preset % 16); }
  }
  pads();
  if (reduced) return;

  function show(src) {                                   /* troca a tela com fade */
    [imgs, zoom].forEach(function (pair) {
      var back = pair[1 - front];
      back.setAttribute("href", src);
      back.style.opacity = "1"; pair[front].style.opacity = "0";
    });
    front = 1 - front;
  }
  function knob(n) {                                     /* acende o anel do knob K<n> (o que mexe na página) */
    var k = $("kb-k" + n); if (!k) return;
    k.classList.add("on");
    setTimeout(function () { k.classList.remove("on"); }, 1600);
  }
  function press(id) { var b = $(id); if (!b) return; b.classList.add("on"); setTimeout(function () { b.classList.remove("on"); }, 260); }
  var EN = document.documentElement.lang === "en";
  function say(t) { cap.style.opacity = "0"; setTimeout(function () { cap.textContent = t; cap.style.opacity = "1"; }, 250); }

  /* a frase nas teclas: índices das 37 teclas (0 = o Dó mais grave) */
  var phrase = [12, 16, 19, 24, 19, 16, 14, 17, 21, 26, 21, 17, 12, 16, 19, 23];
  var ni = 0, held = null;
  function noteTick() {
    if (held) held.classList.remove("on");
    held = $("kb-n" + phrase[ni % phrase.length]); ni++;
    if (held) held.classList.add("on");
  }

  var steps = [
    function () { show("/firmware/aura-keys/img/tela-abertura.webp?v=2"); say(EN?"Power on the keyboard: AURA Keys":"Liga o teclado: AURA Keys"); },
    function () { show("/firmware/aura-keys/img/tela-osc-sb.webp?v=2"); press("kb-bl"); say(EN?"SCALE · the three oscillators":"SCALE · os três osciladores"); knob(2); },
    function () { show("/firmware/aura-keys/img/tela-filt-sb.webp?v=2"); say(EN?"K8 · filter cutoff, direct":"K8 · cutoff do filtro, direto"); knob(8); },
    function () { show("/firmware/aura-keys/img/tela-fenv-sb.webp?v=2"); say(EN?"CHORD · the envelopes":"CHORD · os contornos"); knob(3); },
    function () { show("/firmware/aura-keys/img/tela-fx-sb.webp?v=2"); say(EN?"FX · reverb, delay, chorus and drive":"FX · reverb, delay, chorus e drive"); knob(4); },
    function () { press("kb-p0"); show("/firmware/aura-keys/img/tela-ctrl-sb.webp?v=2"); say(EN?"< and > or the 16 pads choose the preset":"< e > ou os 16 pads escolhem o preset"); },
    function () { show("/firmware/aura-keys/img/tela-mix-sb.webp?v=2"); say(EN?"K2 to K5 · the knobs of the page on screen":"K2 a K5 · os knobs da página na tela"); knob(5); }
  ];
  var si = 0, timer = 0, notes = 0;
  function step() { steps[si % steps.length](); si++; }
  function start() {
    if (timer) return;
    step(); timer = setInterval(step, 2800); notes = setInterval(noteTick, 360);
  }
  function stop() {
    clearInterval(timer); clearInterval(notes); timer = notes = 0;
    if (held) { held.classList.remove("on"); held = null; }
  }
  /* só anima com a abertura na tela e a aba visível */
  var visible = true, onScreen = true;
  function sync() { if (visible && onScreen) start(); else stop(); }
  document.addEventListener("visibilitychange", function () { visible = !document.hidden; sync(); });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (e) { onScreen = e[0].isIntersecting; sync(); }, { threshold: 0.15 }).observe(svg);
  } else sync();
})();
