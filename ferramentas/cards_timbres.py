#!/usr/bin/env python3
"""Leva os 28 primeiros timbres da página Timbres (ela tem os 64) para o tocador da página principal do AURA Keys (PT e EN): nome, tipo, ondas, contorno, descrição e etiquetas.
Mudou um card em firmware/aura-keys/timbres/ (ou en/timbres/): rode este script.
Uso: python3 ferramentas/cards_timbres.py            -> atualiza as páginas
     python3 ferramentas/cards_timbres.py --conferir -> só confere (erro se estiverem diferentes)"""
import os, re, sys
B = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "firmware", "aura-keys")
INI, FIM = "<!-- sons: gerado por ferramentas/cards_timbres.py -->", "<!-- /sons -->"
CARD = re.compile(r'<article class="tc" id="t(\d+)">.*?<span class="lcd tcat">(.*?)</span>.*?<h3>(.*?)</h3><p class="osc lcd">(.*?)</p>.*?<polyline[^>]*? points="(.*?)".*?</div><p>(.*?)</p>.*?<div class="chips">(.*?)</div>', re.S)
at = lambda s: re.sub(r"&(?!\w+;)", "&amp;", s).replace('"', "&quot;")
velhas = []
for de, para in (("timbres/index.html", "index.html"), ("en/timbres/index.html", "en/index.html")):
    cards = CARD.findall(open(os.path.join(B, de), encoding="utf8").read())
    assert len(cards) == 64, (de, len(cards))
    cards = cards[:28]                       # a cena "Ouça agora" foi desenhada para 28 botões
    f = os.path.join(B, para)
    s = open(f, encoding="utf8").read()
    a, b = s.index(INI), s.index(FIM)
    linhas = [f'<button data-i="{i}" data-n="{n}" data-k="{at(k + " · " + o)}" data-d="{at(d)}" data-e="{e}" data-c="{at("|".join(re.findall("<i>(.*?)</i>", c)))}" aria-pressed="false">{h}</button>' for i, (n, k, h, o, e, d, c) in enumerate(cards)]
    novo = s[:a] + INI + "\n" + "\n".join(linhas) + "\n" + s[b:]
    if novo != s:
        velhas.append(para)
        if "--conferir" not in sys.argv:
            open(f, "w", encoding="utf8", newline="\n").write(novo)
print(("diferentes: " if "--conferir" in sys.argv else "atualizadas: ") + (", ".join(velhas) or "nenhuma"))
sys.exit(1 if velhas and "--conferir" in sys.argv else 0)
