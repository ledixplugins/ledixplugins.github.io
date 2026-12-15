/* AURA Synth (firmware): o SMK-37 Pro desenhado toca sozinho. A tela mostra as páginas reais do AURA Synth, o knob que
   mexe nelas gira, os pads mostram o preset (azul fraco, o atual em branco) e as teclas tocam uma frase.
   Sem JavaScript, ou com movimento reduzido, fica parado na tela de abertura. © 2026 Ledix Plugins. */
(function () {
  "use strict";
  var svg = document.querySelector(".kbd");
  if (!svg) return;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (id) { return document.getElementById(id); };
  var cap = $("kbd-cap");
  var imgs = [svg.querySelector(".kb-s0"), svg.querySelector(".kb-s1")], front = 0;
  var preset = 0;
  function pads() {
    for (var i = 0; i < 16; i++) { var p = $("kb-p" + i); p.classList.toggle("cur", i === preset % 16); }
  }
  pads();
  if (reduced) return;

  function show(src) {                                   /* troca a tela com fade */
    var back = imgs[1 - front];
    back.setAttribute("href", src);
    back.style.opacity = "1"; imgs[front].style.opacity = "0";
    front = 1 - front;
  }
  var ang = {};
  function knob(n, delta) {                              /* gira o knob K<n> e acende o anel */
    var k = $("kb-k" + n); if (!k) return;
    ang[n] = (ang[n] || 0) + delta;
    k.classList.add("on");
    k.querySelector(".kb-rot").style.transform = "rotate(" + ang[n] + "deg)";
    setTimeout(function () { k.classList.remove("on"); }, 1500);
  }
  function press(id) { var b = $(id); if (!b) return; b.classList.add("on"); setTimeout(function () { b.classList.remove("on"); }, 260); }
  function fader(n, y) { var f = $("kb-f" + n); if (f) f.setAttribute("y", y); }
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
    function () { show("img/tela-abertura.webp"); say("Liga o teclado: AURA Synth"); },
    function () { show("img/tela-osc.webp"); press("kb-bl"); say("SCALE · os três osciladores"); knob(2, 50); },
    function () { show("img/tela-filt.webp"); say("K8 · cutoff do filtro, direto"); knob(8, -70); },
    function () { show("img/tela-fenv.webp"); say("CHORD · os contornos"); knob(3, 60); fader(1, 80); fader(2, 150); },
    function () { show("img/tela-fx.webp"); say("FX · reverb, delay, chorus e drive"); knob(4, 45); },
    function () { preset++; pads(); press("kb-br"); show("img/tela-ctrl.webp"); say("< e > ou os 16 pads trocam de preset"); },
    function () { show("img/tela-mix.webp"); say("K2 a K5 · os knobs da página na tela"); knob(5, -40); fader(1, 110); fader(2, 124); }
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
