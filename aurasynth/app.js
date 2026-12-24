/* AURA Synth — rolagem conceitual.
   Um único laço de rolagem (requestAnimationFrame) move a abertura, o zoom
   guiado pelo painel e a frase que acende palavra por palavra. */
(function () {
  "use strict";

  var DEMO_URL = "/synth/?demo=1";
  /* A demo vem do GitHub Pages. Enquanto o domínio próprio estiver ligado lá,
     o github.io redireciona para ledixplugins.com.br; depois da migração para
     o Cloudflare ela fica no github.io. Aceita as duas origens. */
  var DEMO_ORIGINS = ["https://ledixplugins.github.io", "https://ledixplugins.com.br"];
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function clamp(v, a, b) { return Math.min(Math.max(v, a), b); }
  function ease(t) { return 1 - Math.pow(1 - t, 3); }
  function smooth(t) { return t * t * (3 - 2 * t); }
  // progresso de uma seção alta (0 no topo, 1 no fim), a partir de um retângulo já medido
  function progress(r, vh) {
    var span = r.height - vh;
    return span > 0 ? clamp(-r.top / span, 0, 1) : (r.top < 0 ? 1 : 0);
  }
  // a seção está na tela ou a até meia tela de distância?
  function near(r, vh) { return r.bottom > -vh * 0.5 && r.top < vh * 1.5; }

  /* ---------- 1. Abertura ---------- */
  var intro = document.getElementById("topo");
  var introCopy = document.getElementById("intro-copy");
  var introDevice = document.getElementById("intro-device");
  var introImg = introDevice.querySelector(".kbd3d");

  function drawIntro(r, vh) {
    var p = ease(progress(r, vh));
    introCopy.style.opacity = String(1 - clamp(p * 1.6, 0, 1));
    introCopy.style.transform = "translateY(" + (-p * 80).toFixed(1) + "px) scale(" + (1 - p * 0.06).toFixed(3) + ")";
    introImg.style.transform = "scale(" + (0.94 + p * 0.06).toFixed(3) + ")";
    /* sobe o painel até ele caber inteiro na tela, também em janelas baixas */
    var top0 = introDevice.offsetTop, h0 = introDevice.offsetHeight;
    var need = top0 + h0 - (vh - 24);
    var dy = Math.min(Math.max(vh * 0.38, need), Math.max(0, top0 - 96));
    introDevice.style.transform = "translateY(" + (-p * dy).toFixed(1) + "px)";
  }

  /* ---------- 2. Por dentro: o painel fica no centro e só desce; a parte da vez acende e o resto escurece ---------- */
  var tour = document.getElementById("por-dentro");
  var stage = document.getElementById("tour-stage");
  var tourImg = document.getElementById("tour-img");
  var spot = document.getElementById("tour-spot");
  var caps = Array.prototype.slice.call(document.querySelectorAll(".tour-cap"));
  var bar = document.getElementById("tour-bar");
  var RATIO = 4 / 3;
  // destaques em frações da imagem (4:3), de cima para baixo, na mesma ordem das legendas
  var REGIONS = [
    { x: 0.791, y: 0.024, w: 0.171, h: 0.052 }, // painel inteiro, com pânico, cadeado, ajustes e tela cheia marcados
    { x: 0.040, y: 0.080, w: 0.785, h: 0.128 }, // osciladores
    { x: 0.545, y: 0.216, w: 0.412, h: 0.126 }, // filtro
    { x: 0.040, y: 0.348, w: 0.918, h: 0.100 }, // LFO e envelopes
    { x: 0.022, y: 0.594, w: 0.956, h: 0.398 }  // pitch, mod e teclado
  ];
  var box = { H: 0, w0: 0, w1: 0 };

  function layoutTour() {
    var W = stage.clientWidth, H = stage.clientHeight;
    var w0 = Math.min(W - 40, (H - 32) * RATIO, 1100);                       // painel inteiro
    var w1 = Math.min(W * 0.92, (H - 40) / 0.40 * RATIO, 1400);              // de perto: o teclado inteiro cabe na altura
    box = { W: W, H: H, w0: w0, w1: Math.max(w0, w1) };
  }

  // topo do painel na tela para a parada i, com a largura w (o painel nunca sobra em cima nem embaixo)
  function panelTop(i, w) {
    var h = w / RATIO, r = REGIONS[i];
    if (i === 0 || h <= box.H - 32) return (box.H - h) / 2;
    return clamp(box.H / 2 - (r.y + r.h / 2) * h, box.H - 16 - h, 16);
  }

  var activeCap = -1, spotAt = -1;
  function paintTour(t) {
    var last = REGIONS.length - 1;
    var i = Math.min(Math.floor(t), last - 1);
    var f = t - i;
    var wa = i === 0 ? box.w0 : box.w1, wb = box.w1;
    var w = wa + (wb - wa) * f;
    var y = panelTop(i, wa) + (panelTop(i + 1, wb) - panelTop(i, wa)) * f;
    tourImg.style.width = w.toFixed(1) + "px";
    tourImg.style.height = (w / RATIO).toFixed(1) + "px";
    tourImg.style.transform = "translate3d(" + ((box.W - w) / 2).toFixed(1) + "px," + y.toFixed(1) + "px,0)";
    // o destaque apaga numa parte e acende na outra, sem atravessar o painel
    var k = f < 0.5 ? i : i + 1;
    if (k !== spotAt) {
      var r = REGIONS[k];
      spot.style.left = r.x * 100 + "%"; spot.style.top = r.y * 100 + "%";
      spot.style.width = r.w * 100 + "%"; spot.style.height = r.h * 100 + "%";
      spot.classList.toggle("dim", k > 0);
      spotAt = k;
    }
    spot.style.opacity = clamp(Math.abs(1 - 2 * f) * 4, 0, 1).toFixed(3);
    bar.style.transform = "scaleX(" + (t / last).toFixed(3) + ")";
    if (k !== activeCap) {
      caps.forEach(function (el, n) { el.classList.toggle("on", n === k); });
      activeCap = k;
    }
  }
  // a posição do painel sai direto da rolagem: avança e volta junto com ela, sem pausa e sem atraso
  function drawTour(r, vh) { paintTour(progress(r, vh) * (REGIONS.length - 1)); }

  /* ---------- 3. Frase que acende palavra por palavra ---------- */
  var statement = document.getElementById("statement");
  var words = [];
  (function split(node) {
    Array.prototype.slice.call(node.childNodes).forEach(function (n) {
      if (n.nodeType === 3) {
        var frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(function (part) {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
          var s = document.createElement("span");
          s.className = "w"; s.textContent = part;
          frag.appendChild(s); words.push(s);
        });
        node.replaceChild(frag, n);
      } else if (n.nodeType === 1) { split(n); }
    });
  })(statement);

  var litWords = -1;
  function drawStatement(r, vh) {
    // acende enquanto a frase cruza de 85% a 35% da altura da tela
    var p = clamp((vh * 0.85 - r.top) / (vh * 0.5 + r.height * 0.5), 0, 1);
    var n = Math.round(p * words.length);
    if (n === litWords) return;
    words.forEach(function (w, k) { w.classList.toggle("on", k < n); });
    litWords = n;
  }

  /* ---------- Laço de rolagem ---------- */
  var dock = document.getElementById("dock");
  var download = document.getElementById("baixar");
  var ticking = false;
  var dockShown = null;
  var dockLink = dock.querySelector("a");
  function frame() {
    ticking = false;
    // 1. Mede tudo primeiro (nenhuma alteração entre as medições, então o
    //    navegador calcula o layout uma vez só por quadro)
    var vh = window.innerHeight;
    var rIntro = intro.getBoundingClientRect();
    var rTour = tour.getBoundingClientRect();
    var rStatement = statement.getBoundingClientRect();
    var rDownload = download.getBoundingClientRect();

    // 2. Só depois altera, e só o que está perto da tela
    if (!reduced) {
      if (near(rIntro, vh)) drawIntro(rIntro, vh);
      if (near(rTour, vh)) drawTour(rTour, vh);
      if (near(rStatement, vh)) drawStatement(rStatement, vh);
    }
    // a barra do celular aparece depois do zoom pelo painel, para não cobrir as legendas
    var show = rTour.bottom < vh * 0.5 && rDownload.top > vh;
    if (show !== dockShown) {
      dock.classList.toggle("on", show);
      dock.setAttribute("aria-hidden", show ? "false" : "true");
      dockLink.tabIndex = show ? 0 : -1;
      dockShown = show;
    }
  }
  function request() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }

  if (!reduced) layoutTour();
  window.addEventListener("scroll", request, { passive: true });
  window.addEventListener("resize", function () { if (!reduced) layoutTour(); request(); });
  frame();

  /* ---------- Links internos ----------
     Rolagem suave só para trechos curtos. Num pulo longo (ex.: do topo até o
     preço), a página salta para perto do destino e desliza só o final, em vez
     de "tocar" a abertura e o passeio inteiro no caminho. */
  document.addEventListener("click", function (e) {
    var a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
    var id = a.getAttribute("href").slice(1);
    var target = id ? document.getElementById(id) : null;
    if (!target) return;
    e.preventDefault();
    var vh = window.innerHeight;
    var top = target.getBoundingClientRect().top + window.scrollY - 32;   // 32: o titulo fica abaixo do menu fixo
    var dist = top - window.scrollY;
    if (!reduced && Math.abs(dist) > vh * 1.5) {
      window.scrollTo({ top: top - Math.sign(dist) * vh * 0.6, behavior: "instant" });
    }
    window.scrollTo({ top: top, behavior: reduced ? "instant" : "smooth" });
    if (history.pushState) history.pushState(null, "", "#" + id);
    if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
  });

  /* ---------- Acabamento grafite / prateado ---------- */
  var picks = document.querySelectorAll("[data-pick]");
  Array.prototype.forEach.call(picks, function (btn) {
    btn.addEventListener("click", function () {
      var v = btn.getAttribute("data-pick");
      Array.prototype.forEach.call(picks, function (b) { b.setAttribute("aria-checked", b === btn ? "true" : "false"); });
      Array.prototype.forEach.call(document.querySelectorAll(".finish-img"), function (img) {
        img.classList.toggle("is-shown", img.getAttribute("data-finish") === v);
      });
    });
  });

  /* ---------- Demonstração em tela cheia ---------- */
  var sheet = document.getElementById("sheet");
  var sheetBody = document.getElementById("sheet-body");
  var loading = document.getElementById("sheet-loading");
  var sheetClose = document.getElementById("sheet-close");
  var demo = null, lastFocus = null, failTimer = null;
  /* Foco preso na demonstração: o resto da página fica inerte enquanto ela está aberta */
  function setInert(on) {
    Array.prototype.forEach.call(document.body.children, function (el) {
      if (el === sheet || el.tagName === "SCRIPT") return;
      if (on) el.setAttribute("inert", ""); else el.removeAttribute("inert");
    });
  }

  function openDemo() {
    lastFocus = document.activeElement;
    loading.innerHTML = 'Ligando o AURA Synth <span class="cursor" aria-hidden="true"></span>';
    loading.hidden = false;
    demo = document.createElement("iframe");
    demo.src = DEMO_URL;
    demo.title = "AURA Synth, demonstração tocável";
    demo.allow = "autoplay; midi; bluetooth; fullscreen";
    demo.addEventListener("load", function () { clearTimeout(failTimer); loading.hidden = true; demo.classList.add("ready"); });
    failTimer = setTimeout(function () {
      loading.textContent = "Não foi possível abrir a demonstração. Verifique a conexão e tente de novo.";
    }, 20000);
    sheetBody.appendChild(demo);
    sheet.classList.add("on");
    setInert(true);
    document.documentElement.style.overflow = "hidden";
    sheetClose.focus();
  }
  /* Celular em pé: botão "Deitar" gira a demonstração 90° para o teclado ficar na horizontal */
  var rotateBtn = document.getElementById("sheet-rotate");
  var rotateLabel = document.getElementById("sheet-rotate-label");
  function fitRotation() {
    sheet.style.setProperty("--vw", window.innerWidth + "px");
    sheet.style.setProperty("--vh", window.innerHeight + "px");
  }
  function setRotated(on) {
    fitRotation();
    sheet.classList.toggle("is-rotated", on);
    rotateBtn.setAttribute("aria-pressed", on ? "true" : "false");
    rotateLabel.textContent = on ? "Em pé" : "Deitar";
  }
  rotateBtn.addEventListener("click", function () {
    setRotated(!sheet.classList.contains("is-rotated"));
  });
  window.addEventListener("resize", function () { if (sheet.classList.contains("is-rotated")) fitRotation(); });

  function closeDemo() {
    if (!sheet.classList.contains("on")) return;
    clearTimeout(failTimer);
    setRotated(false);
    sheet.classList.remove("on");
    setInert(false);
    if (demo) { demo.remove(); demo = null; }
    document.documentElement.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  Array.prototype.forEach.call(document.querySelectorAll("[data-demo]"), function (b) { b.addEventListener("click", openDemo); });
  sheetClose.addEventListener("click", closeDemo);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeDemo(); });
  window.addEventListener("message", function (e) {
    if (DEMO_ORIGINS.indexOf(e.origin) !== -1 && e.data && e.data.aura === "close") closeDemo();
  });

  /* ---------- Sistema recomendado ---------- */
  var ua = navigator.userAgent;
  var touch = /Android|iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  var plat = ((navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || "") + " " + ua;
  var os = touch ? "" : /Win/.test(plat) ? "win" : /Mac/.test(plat) ? "mac" : "";
  if (touch) document.getElementById("mobile-note").hidden = false;
  if (os) { var card = document.querySelector('.os-card[data-os="' + os + '"]'); if (card) card.classList.add("rec"); }

  /* ---------- Revelação ao rolar e link ativo ---------- */
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("on"); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    Array.prototype.forEach.call(document.querySelectorAll(".rv"), function (n) { io.observe(n); });

    var navLinks = document.querySelectorAll(".nav-links a");
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        Array.prototype.forEach.call(navLinks, function (a) {
          a.setAttribute("aria-current", a.getAttribute("href") === "#" + en.target.id ? "true" : "false");
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    ["topo", "por-dentro", "recursos", "duvidas", "baixar"].forEach(function (id) { spy.observe(document.getElementById(id)); });
  } else {
    Array.prototype.forEach.call(document.querySelectorAll(".rv"), function (n) { n.classList.add("on"); });
  }
})();
