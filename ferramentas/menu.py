#!/usr/bin/env python3
"""O menu do site, igual em todas as páginas. Para mudar um item, mude aqui e rode:  python3 ferramentas/menu.py
Confere sem gravar:  python3 ferramentas/menu.py --conferir
Linha 1 (todas as páginas): os produtos e o apoio. Linha 2 (páginas de um produto): as páginas daquele produto.
A home, as páginas principais dos três produtos e o Apoie (PT e EN) têm o próprio cabeçalho, escrito nelas (assets/site/).
O visual fica em assets/menu.css. O editor, o instalador e os aplicativos têm barra própria.
As páginas do AURA Keys (testar, timbres, manual e cola) usam a barra e a abertura do editor e do instalador: assets/barra.css."""
import pathlib, re, sys
RAIZ = pathlib.Path(__file__).resolve().parent.parent
V = "1"                                            # mude ao alterar menu.css ou menu.js
K = "/firmware/aura-keys/"
PT = '<svg viewBox="0 0 28 20" width="28" height="20" aria-hidden="true" focusable="false"><rect width="28" height="20" rx="3" fill="#1b9a46"/><path d="M14 2.6 25.2 10 14 17.4 2.8 10z" fill="#f7d417"/><circle cx="14" cy="10" r="4.1" fill="#27418f"/><path d="M10.2 9.2c2.7-.6 5.6-.1 7.7 1.3" stroke="#fff" stroke-width=".9" fill="none"/></svg>'
EN = '<svg viewBox="0 0 28 20" width="28" height="20" aria-hidden="true" focusable="false"><rect width="28" height="20" rx="3" fill="#1d2f6f"/><path d="M0 0 28 20M28 0 0 20" stroke="#fff" stroke-width="4"/><path d="M0 0 28 20M28 0 0 20" stroke="#c8102e" stroke-width="1.6"/><path d="M14 0v20M0 10h28" stroke="#fff" stroke-width="6.5"/><path d="M14 0v20M0 10h28" stroke="#c8102e" stroke-width="3.6"/></svg>'
PRODUTOS = {
    "pt": [("keys", "AURA Keys", K, "Firmware para o SMK-37 Pro"), ("synth", "AURA Synth", "/aurasynth/", "Sintetizador para Windows e Mac"),
           ("pad", "AURA Pad", "/aurapad/", "Pads e bateria para o louvor"),
           ("apoie", "Apoie", "/apoiar/", "Pix ou cartão, se quiser")],
    "en": [("keys", "AURA Keys", K + "en/", "Firmware for the SMK-37 Pro"), ("synth", "AURA Synth", "/aurasynth/en/", "Synth for Windows and Mac"),
           ("pad", "AURA Pad", "/aurapad/en/", "Pads and drums for worship"),
           ("apoie", "Support", "/apoiar/en/", "Card or Pix, if you like")]}
SUB = {
    ("keys", "pt"): [("inicio", "Visão geral", K), ("timbres", "Timbres", K + "timbres/"), ("teste", "Testar agora", K + "teste/"), ("editor", "Editor", K + "editor/"),
                     ("manual", "Manual", K + "manual/"), ("duvidas", "Dúvidas", K + "#duvidas")],
    ("keys", "en"): [("inicio", "Overview", K + "en/"), ("timbres", "Sounds", K + "en/timbres/"), ("teste", "Try now", K + "en/teste/"), ("editor", "Editor", K + "editor/"),
                     ("manual", "Manual", K + "en/manual/"), ("duvidas", "FAQ", K + "en/#duvidas")],
    ("synth", "pt"): [("inicio", "Visão geral", "/aurasynth/"), ("recursos", "Recursos", "/aurasynth/#recursos"), ("manual", "Manual", "/aurasynth/manual/"), ("duvidas", "Dúvidas", "/aurasynth/#duvidas")],
    ("pad", "pt"): [("inicio", "Visão geral", "/aurapad/"), ("recursos", "Recursos", "/aurapad/#recursos"), ("manual", "Manual", "/aurapad/manual/"), ("duvidas", "Dúvidas", "/aurapad/#duvidas")]}
INST = {"pt": ("Instalar grátis", K + "#instalar"), "en": ("Install for free", K + "en/#instalar")}
# arquivo: (produto, página, idioma, botão, outro idioma)
PAGINAS = {
    "404.html": ("", "", "pt", None, None),
    "aurasynth/manual/index.html": ("synth", "manual", "pt", ("Baixar grátis", "/aurasynth/#baixar"), None),
    "aurapad/manual/index.html": ("pad", "manual", "pt", ("Baixar grátis", "/aurapad/#baixar"), None)}
for p in ("timbres", "teste", "manual"):
    PAGINAS[f"firmware/aura-keys/{p}/index.html"] = ("keys", p, "pt", INST["pt"], f"{K}en/{p}/")
    PAGINAS[f"firmware/aura-keys/en/{p}/index.html"] = ("keys", p, "en", INST["en"], f"{K}{p}/")
PAGINAS["firmware/aura-keys/en/cheatsheet/index.html"] = ("keys", "cola", "en", None, None)
VB = "1"                                           # mude ao alterar barra.css
# as páginas do AURA Keys: o nome, a chamada e os botões da abertura
ABRE = {
    ("teste", "pt"): ("Toque agora", "O firmware de verdade, rodando no seu navegador. Ligue o teclado, gire os knobs e ouça."),
    ("teste", "en"): ("Play it now", "The real firmware, running in your browser. Turn the keyboard on, grab a knob and listen."),
    ("timbres", "pt"): ("28 timbres", "Do sub que treme o chão ao lead que canta. Aperte e ouça cada um."),
    ("timbres", "en"): ("28 sounds", "From subs that shake the floor to a lead that sings. Press and listen to each one."),
    ("manual", "pt"): ("Manual", "Do primeiro som ao palco: tudo o que o seu SMK-37 Pro passa a fazer."),
    ("manual", "en"): ("Manual", "From your first sound to the stage: everything your SMK-37 Pro can now do."),
    ("cola", "en"): ("Cheat sheet", "Every button, knob and shortcut on one page. Print it and keep it by the keyboard.")}
BOTOES = {
    "pt": [("teste", "Testar agora", K + "teste/"), ("timbres", "Timbres", K + "timbres/"), ("inst", "Instalador", K + "instalador/"),
           ("editor", "Editor", K + "editor/"), ("manual", "Manual", K + "manual/")],
    "en": [("teste", "Play it now", K + "en/teste/"), ("timbres", "Sounds", K + "en/timbres/"), ("inst", "Installer", K + "instalador/"),
           ("editor", "Editor", K + "editor/"), ("manual", "Manual", K + "en/manual/"), ("cola", "Cheat sheet", K + "en/cheatsheet/")]}
CORACAO = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 20.5 3.9 12.6a5.2 5.2 0 0 1 7.4-7.4l.7.7.7-.7a5.2 5.2 0 0 1 7.4 7.4z"/></svg>'
INI, FIM = "<!-- menu: gerado por ferramentas/menu.py -->", "<!-- /menu -->"


def barra(arq):
    """a barra curta e a abertura das páginas do AURA Keys, iguais às do editor e do instalador"""
    _, pag, lg, _, outro = PAGINAS[arq]
    en, aqui = lg == "en", "/" + arq.replace("index.html", "")
    outro = outro or K                             # a cola só existe em inglês: PT leva à página do produto
    hp, he = (outro, aqui) if en else (aqui, outro)
    l = lambda k, hl, n, h: f'''<a href="{h}" hreflang="{hl}" lang="{hl}" aria-label="{k.upper()}, {n}"{' aria-current="true"' if k == lg else ""} onclick="try{{localStorage.setItem('aura-lang','{k}')}}catch(e){{}}">{k.upper()}</a>'''
    prods = "".join(f'<a href="{h}" aria-label="{n}"{" aria-current=\"true\"" if k == "keys" else ""}>{n.split()[-1]}</a>' for k, n, h, _ in PRODUTOS[lg][:3])
    _, apoie, ha, _ = PRODUTOS[lg][3]
    nome, chamada = ABRE[pag, lg]
    bts = "".join(f'<a href="{h}"{" aria-current=\"page\"" if k == pag else ""}>{n}</a>' for k, n, h in BOTOES[lg])
    return (f'{INI}\n<nav class="lb" aria-label="{"Main" if en else "Principal"}"><a class="logo" href="{"/en/" if en else "/"}" aria-label="Ledix Plugins, {"home page" if en else "página inicial"}">'
            f'<img src="/assets/ledix-logo.png?v=3" width="54" height="28" alt=""></a>{prods}<a class="ap" href="{ha}" aria-label="{apoie}">{CORACAO}<span>{apoie}</span></a>'
            f'<div role="group" aria-label="Idioma / Language">{l("pt", "pt-BR", "Português", hp)}{l("en", "en", "English", he)}</div></nav>\n'
            f'<header class="lh{" sm" if pag == "teste" else ""}"><p class="kick">Firmware · M-Vave SMK-37 Pro</p><h1><span class="name">AURA Keys</span> <span class="what">{nome}</span></h1>'
            f'<p class="lead">{chamada}</p><nav class="pages" aria-label="AURA Keys">{bts}</nav></header>\n<script src="/assets/hub.js?v=1"></script>\n{FIM}')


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
    cls = "lx-bar"
    t = (f'<nav class="lx" aria-label="{"Main" if en else "Principal"}"><div class="{cls}">'
         f'<a class="lx-logo" href="{"/en/" if en else "/"}" aria-label="Ledix Plugins, {"home page" if en else "página inicial"}"><img src="/assets/ledix-logo.png?v=3" width="54" height="28" alt=""><b>LEDIX</b></a>\n'
         f'<ul class="lx-main">{itens}</ul>{ln}{bt}\n<details class="lx-more"><summary><i aria-hidden="true"></i>Menu</summary><div class="lx-panel"><ul>{painel}</ul>{pl}</div></details></div></nav>')
    s = SUB.get((prod, lg))
    if s:
        t += (f'\n<nav class="lx-sub" aria-label="{dict((k, n) for k, n, _, _ in PRODUTOS[lg])[prod]}"><ul>'
              + "".join(f'<li><a href="{lim(h)}"{atual(k == pag and k)}>{n}</a></li>' for k, n, h in s) + "</ul></nav>")
    return f"{INI}\n{t}\n{FIM}", bool(s)


def aplica(arq):
    p = RAIZ / arq
    s = velho = p.read_bytes().decode()
    keys = PAGINAS[arq][0] == "keys"
    m, sub = (barra(arq), False) if keys else menu(arq)
    if INI in s:
        s = s[:s.index(INI)] + m + s[s.index(FIM) + len(FIM):]
    elif re.search(r'<nav [^>]*class="nav"', s):   # o menu antigo
        i = re.search(r'<nav [^>]*class="nav"', s).start()
        s = s[:i] + m + s[s.index("</nav>", i) + 6:]
    else:
        s = re.sub(r"(<body[^>]*>)", lambda x: x.group(1) + "\n" + m, s, count=1)
    cab = f'<link rel="stylesheet" href="/assets/menu.css?v={V}"><script defer src="/assets/menu.js?v={V}"></script>'
    s = re.sub(r'<link rel="stylesheet" href="/assets/menu\.css[^>]*><script defer src="/assets/menu\.js[^>]*></script>\n?', "", s)
    s = re.sub(r'<link rel="stylesheet" href="/assets/barra\.css[^>]*>\n?', "", s)
    if keys:
        cab = f'<link rel="stylesheet" href="/assets/barra.css?v={VB}">'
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
