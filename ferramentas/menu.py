#!/usr/bin/env python3
"""O menu do site, igual em todas as páginas. Para mudar um item, mude aqui e rode:  python3 ferramentas/menu.py
Confere sem gravar:  python3 ferramentas/menu.py --conferir
Linha 1 (todas as páginas): os produtos e o apoio. Linha 2 (páginas de um produto): as páginas daquele produto.
O visual fica em assets/menu.css. O editor, o instalador e os aplicativos têm barra própria."""
import pathlib, re, sys
RAIZ = pathlib.Path(__file__).resolve().parent.parent
V = "1"                                            # mude ao alterar menu.css ou menu.js
K = "/firmware/aura-keys/"
PT = '<svg viewBox="0 0 28 20" width="28" height="20" aria-hidden="true" focusable="false"><rect width="28" height="20" rx="3" fill="#1b9a46"/><path d="M14 2.6 25.2 10 14 17.4 2.8 10z" fill="#f7d417"/><circle cx="14" cy="10" r="4.1" fill="#27418f"/><path d="M10.2 9.2c2.7-.6 5.6-.1 7.7 1.3" stroke="#fff" stroke-width=".9" fill="none"/></svg>'
EN = '<svg viewBox="0 0 28 20" width="28" height="20" aria-hidden="true" focusable="false"><rect width="28" height="20" rx="3" fill="#1d2f6f"/><path d="M0 0 28 20M28 0 0 20" stroke="#fff" stroke-width="4"/><path d="M0 0 28 20M28 0 0 20" stroke="#c8102e" stroke-width="1.6"/><path d="M14 0v20M0 10h28" stroke="#fff" stroke-width="6.5"/><path d="M14 0v20M0 10h28" stroke="#c8102e" stroke-width="3.6"/></svg>'
PRODUTOS = {
    "pt": [("keys", "AURA Keys", K, "Firmware para o SMK-37 Pro"), ("synth", "AURA Synth", "/aurasynth/", "Sintetizador para Windows e Mac"),
           ("pad", "AURA Pad", "/aurapad/", "Pads e bateria para o louvor"), ("tone", "AURA Tone", "/auratone/", "Descubra o tom da música"),
           ("apoie", "Apoie", "/apoiar/", "Pix ou cartão, se quiser")],
    "en": [("keys", "AURA Keys", K + "en/", "Firmware for the SMK-37 Pro"), ("synth", "AURA Synth", "/aurasynth/", "Synth for Windows and Mac"),
           ("pad", "AURA Pad", "/aurapad/", "Pads and drums for worship"), ("tone", "AURA Tone", "/auratone/", "Find the key of the song"),
           ("apoie", "Support", "/apoiar/en/", "Card or Pix, if you like")]}
SUB = {
    ("keys", "pt"): [("inicio", "Visão geral", K), ("timbres", "Timbres", K + "timbres/"), ("teste", "Testar online", K + "teste/"), ("editor", "Editor", K + "editor/"),
                     ("manual", "Manual", K + "manual/"), ("duvidas", "Dúvidas", K + "#duvidas")],
    ("keys", "en"): [("inicio", "Overview", K + "en/"), ("timbres", "Sounds", K + "en/timbres/"), ("teste", "Try online", K + "en/teste/"), ("editor", "Editor", K + "editor/"),
                     ("manual", "Manual", K + "en/manual/"), ("duvidas", "FAQ", K + "en/#duvidas")],
    ("synth", "pt"): [("inicio", "Visão geral", "/aurasynth/"), ("recursos", "Recursos", "/aurasynth/#recursos"), ("manual", "Manual", "/aurasynth/manual/"), ("duvidas", "Dúvidas", "/aurasynth/#duvidas")],
    ("pad", "pt"): [("inicio", "Visão geral", "/aurapad/"), ("recursos", "Recursos", "/aurapad/#recursos"), ("manual", "Manual", "/aurapad/manual/"), ("duvidas", "Dúvidas", "/aurapad/#duvidas")],
    ("tone", "pt"): [("inicio", "Visão geral", "/auratone/"), ("recursos", "Recursos", "/auratone/#recursos"), ("duvidas", "Dúvidas", "/auratone/#duvidas")]}
INST = {"pt": ("Instalar grátis", K + "#instalar"), "en": ("Install for free", K + "en/#instalar")}
# arquivo: (produto, página, idioma, botão, outro idioma)
PAGINAS = {
    "index.html": ("", "", "pt", ("Instalar AURA Keys", K + "#instalar"), None),
    "404.html": ("", "", "pt", None, None),
    "apoiar/index.html": ("apoie", "", "pt", None, "/apoiar/en/"),
    "apoiar/en/index.html": ("apoie", "", "en", None, "/apoiar/"),
    "aurasynth/index.html": ("synth", "inicio", "pt", ("Baixar grátis", "/aurasynth/#baixar"), None),
    "aurasynth/manual/index.html": ("synth", "manual", "pt", ("Baixar grátis", "/aurasynth/#baixar"), None),
    "aurapad/index.html": ("pad", "inicio", "pt", ("Baixar grátis", "/aurapad/#baixar"), None),
    "aurapad/manual/index.html": ("pad", "manual", "pt", ("Baixar grátis", "/aurapad/#baixar"), None),
    "auratone/index.html": ("tone", "inicio", "pt", ("Abrir grátis", "/auratone/app/"), None),
    "firmware/aura-keys/index.html": ("keys", "inicio", "pt", INST["pt"], K + "en/"),
    "firmware/aura-keys/en/index.html": ("keys", "inicio", "en", INST["en"], K)}
for p in ("timbres", "teste", "manual"):
    PAGINAS[f"firmware/aura-keys/{p}/index.html"] = ("keys", p, "pt", INST["pt"], f"{K}en/{p}/")
    PAGINAS[f"firmware/aura-keys/en/{p}/index.html"] = ("keys", p, "en", INST["en"], f"{K}{p}/")
INI, FIM = "<!-- menu: gerado por ferramentas/menu.py -->", "<!-- /menu -->"


def menu(arq):
    prod, pag, lg, cta, outro = PAGINAS[arq]
    en = lg == "en"
    aqui = "/" + arq.replace("index.html", "")
    atual = lambda sim, v="page": f' aria-current="{v}"' if sim else ""
    do_prod = lambda k: atual(k == prod and k, "page" if pag in ("", "inicio") else "true")
    lim = lambda alvo: alvo[len(aqui):] if alvo.startswith(aqui + "#") else alvo   # âncora da própria página
    itens = "".join(f'<li><a href="{h}"{do_prod(k)}>{n}</a></li>' for k, n, h, _ in PRODUTOS[lg])
    painel = "".join(f'<li><a href="{h}"{do_prod(k)}>{n}<small>{d}</small></a></li>' for k, n, h, d in PRODUTOS[lg])
    ln = pl = ""
    if outro:
        par = [("pt", "pt-BR", "Português", PT, outro if en else aqui), ("en", "en", "English", EN, aqui if en else outro)]
        a = lambda k, hl, n, svg, h, txt: f'<li><a href="{h}" hreflang="{hl}" lang="{hl}"' + ("" if txt else f' aria-label="{n}" title="{n}"') + atual(k == lg, "true") + f''' onclick="try{{localStorage.setItem('aura-lang','{k}')}}catch(e){{}}">{svg}{n if txt else ""}</a></li>'''
        ln = '<ul class="lx-lang" aria-label="Idioma / Language">' + "".join(a(*x, False) for x in par) + "</ul>"
        pl = '<ul class="lx-plang" aria-label="Idioma / Language">' + "".join(a(*x, True) for x in par) + "</ul>"
    bt = f'<a class="btn btn-primary button-sm" href="{lim(cta[1])}">{cta[0]}</a>' if cta else ""
    cls = "lx-bar lx-sem-cta-celular" if arq == "index.html" else "lx-bar"
    t = (f'<nav class="lx" aria-label="{"Main" if en else "Principal"}"><div class="{cls}">'
         f'<a class="lx-logo" href="/" aria-label="Ledix Plugins, {"home page" if en else "página inicial"}"><img src="/assets/ledix-logo.png?v=3" width="54" height="28" alt=""><b>LEDIX</b></a>\n'
         f'<ul class="lx-main">{itens}</ul>{ln}{bt}\n<details class="lx-more"><summary><i aria-hidden="true"></i>Menu</summary><div class="lx-panel"><ul>{painel}</ul>{pl}</div></details></div></nav>')
    s = SUB.get((prod, lg))
    if s:
        t += (f'\n<nav class="lx-sub" aria-label="{dict((k, n) for k, n, _, _ in PRODUTOS[lg])[prod]}"><ul>'
              + "".join(f'<li><a href="{lim(h)}"{atual(k == pag and k)}>{n}</a></li>' for k, n, h in s) + "</ul></nav>")
    return f"{INI}\n{t}\n{FIM}", bool(s)


def aplica(arq):
    p = RAIZ / arq
    s = velho = p.read_bytes().decode()
    m, sub = menu(arq)
    if INI in s:
        s = s[:s.index(INI)] + m + s[s.index(FIM) + len(FIM):]
    elif re.search(r'<nav [^>]*class="nav"', s):   # o menu antigo
        i = re.search(r'<nav [^>]*class="nav"', s).start()
        s = s[:i] + m + s[s.index("</nav>", i) + 6:]
    else:
        s = re.sub(r"(<body[^>]*>)", lambda x: x.group(1) + "\n" + m, s, count=1)
    cab = f'<link rel="stylesheet" href="/assets/menu.css?v={V}"><script defer src="/assets/menu.js?v={V}"></script>'
    s = re.sub(r'<link rel="stylesheet" href="/assets/menu\.css[^>]*><script defer src="/assets/menu\.js[^>]*></script>\n?', "", s)
    s = s.replace("</head>", cab + "\n</head>", 1)
    corpo = re.search(r"<body[^>]*>", s).group(0)
    limpo = corpo.replace(" lx-tem-sub", "").replace('class="lx-tem-sub"', "").replace("<body >", "<body>")
    if sub:
        limpo = limpo.replace('class="', 'class="', 1).replace('">', ' lx-tem-sub">', 1) if 'class="' in limpo else limpo.replace("<body", '<body class="lx-tem-sub"', 1)
    s = s.replace(corpo, limpo, 1)
    if s != velho and "--conferir" not in sys.argv:
        p.write_bytes(s.encode())
    return s != velho


if __name__ == "__main__":
    mud = [a for a in PAGINAS if aplica(a)]
    print(("fora de dia: " if "--conferir" in sys.argv else "atualizadas: ") + (", ".join(mud) or "nenhuma"))
    sys.exit(1 if mud and "--conferir" in sys.argv else 0)
