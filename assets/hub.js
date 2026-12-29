/* Quem chega pelo The Firmware Hub (?from=hub) vê o nome que o hub mostra, AURA Synth: é o mesmo firmware.
   Nas páginas do AURA Keys, logo depois da abertura (ferramentas/menu.py). Sem ?from=hub, não faz nada. */
if (/[?&]from=hub\b/.test(location.search)) (function () {
  /* a abertura na tela do teclado diz AURA Keys: ali o nome fica */
  var nome = function (t) { return t.replace(/(abertura do )?AURA Keys(?! intro)/g, function (m, a) { return a ? m : "AURA Synth"; }); };
  var K = "/firmware/aura-keys/", en = document.documentElement.lang === "en";
  function troca() {
    document.title = nome(document.title);
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) if (n.nodeValue.indexOf("AURA Keys") >= 0 && !n.parentNode.closest("script,style,.lb,.footer,footer")) n.nodeValue = nome(n.nodeValue);
    document.querySelectorAll("a[href]").forEach(function (a) {
      if (a.host === location.host && a.pathname.indexOf(K) === 0 && /\/$/.test(a.pathname) && !/\/aura-keys\/(en\/)?$/.test(a.pathname)) a.search = "?from=hub";
    });
  }
  troca();                                         /* a abertura, antes de aparecer */
  document.addEventListener("DOMContentLoaded", function () {
    troca();
    var h = document.querySelector("#bem-vindo + figure, #bem-vindo");
    if (!h) return;
    var p = document.createElement("p");
    p.textContent = en ? "On the keyboard screen and on this site, AURA Synth for the SMK-37 Pro is called AURA Keys: it is the same firmware."
                       : "Na tela do teclado e neste site, o AURA Synth para o SMK-37 Pro se chama AURA Keys: é o mesmo firmware.";
    h.after(p);
  });
})();
