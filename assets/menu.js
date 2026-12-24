/* Menu do celular: fecha ao tocar fora, ao escolher um item e com Esc. Sem este arquivo o menu abre e fecha do mesmo jeito. */
(function () {
  var d = document.querySelector(".lx-more"), s = document.querySelector('.lx-sub a[aria-current]');
  if (s && s.parentNode.parentNode.parentNode.scrollWidth > innerWidth) { var c = document.querySelector(".lx-sub"); c.scrollLeft = s.offsetLeft - (c.clientWidth - s.offsetWidth) / 2; }
  if (!d) return;
  document.addEventListener("click", function (e) { if (d.open && (!d.contains(e.target) || e.target.closest(".lx-panel a"))) d.open = false; });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && d.open) { d.open = false; d.querySelector("summary").focus(); } });
})();
