#!/usr/bin/env python3
"""Leva os cards dos 28 timbres para a página principal do AURA Keys (PT e EN), sempre iguais aos da página Timbres.
Mudou um card em firmware/aura-keys/timbres/ (ou en/timbres/): rode este script.
Uso: python3 ferramentas/cards_timbres.py            -> atualiza as páginas
     python3 ferramentas/cards_timbres.py --conferir -> só confere (erro se estiverem diferentes)"""
import os, re, sys
B = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "firmware", "aura-keys")
INI, FIM = "<!-- cards: gerado por ferramentas/cards_timbres.py -->", "<!-- /cards -->"
velhas = []
for de, para in (("timbres/index.html", "index.html"), ("en/timbres/index.html", "en/index.html")):
    cards = re.findall(r'<article class="tc".*?</article>', open(os.path.join(B, de), encoding="utf8").read(), re.S)
    assert len(cards) == 28, (de, len(cards))
    f = os.path.join(B, para)
    s = open(f, encoding="utf8").read()
    a, b = s.index(INI), s.index(FIM)
    novo = s[:a] + INI + "\n" + "\n".join(cards) + "\n" + s[b:]
    if novo != s:
        velhas.append(para)
        if "--conferir" not in sys.argv:
            open(f, "w", encoding="utf8").write(novo)
print(("diferentes: " if "--conferir" in sys.argv else "atualizadas: ") + (", ".join(velhas) or "nenhuma"))
sys.exit(1 if velhas and "--conferir" in sys.argv else 0)
