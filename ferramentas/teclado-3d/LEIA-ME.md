Cena 3D do SMK-37 Pro usada na página do AURA Keys (Three.js, `web.js`). Não é publicada no site.

1. `node web.mjs`: toca o firmware no emulador e grava as telas e as teclas (`w.json`, `wb.bin`).
2. Three.js em `t/node_modules/three`, a fonte Archivo ao lado e um servidor local na porta 8790.
3. `node render.js all`: grava os 360 quadros em `w/`; depois o ffmpeg gera `firmware/aura-keys/video/teclado-3d-*.mp4`.
